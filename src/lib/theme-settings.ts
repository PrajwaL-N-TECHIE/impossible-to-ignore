import { useEffect, useState } from "react";

const SUPABASE_URL = "https://vjoidsvqghfviiqluhcq.supabase.co";
const SUPABASE_KEY = "sb_publishable_ej0zYqQqayLZA-cKafW2hQ_Wh81NmwT";

export const CHRISTMAS_STORAGE_KEY = "orubox_christmas_mode";
export const CHRISTMAS_EVENT_NAME = "orubox:christmas-mode";
export const DEFAULT_CHRISTMAS_MODE = true;

export function getLocalChristmasMode(): boolean {
  if (typeof window === "undefined") return DEFAULT_CHRISTMAS_MODE;
  try {
    const raw = window.localStorage.getItem(CHRISTMAS_STORAGE_KEY);
    if (raw === "true") return true;
    if (raw === "false") return false;
  } catch {
    // Ignore storage access errors (private browsing, etc.)
  }
  return DEFAULT_CHRISTMAS_MODE;
}

/**
 * Fetches the global `christmas_mode` flag from Supabase `site_settings` table
 * using lightweight REST fetch (no @supabase/supabase-js bundle overhead on `/`).
 * Gracefully falls back to localStorage / DEFAULT_CHRISTMAS_MODE if unavailable.
 */
export async function fetchChristmasMode(): Promise<{
  enabled: boolean;
  remoteFound: boolean;
}> {
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/site_settings?key=eq.christmas_mode&select=value&limit=1`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
      },
    );
    if (!res.ok) {
      return { enabled: getLocalChristmasMode(), remoteFound: false };
    }
    const rows = (await res.json()) as Array<{ value?: string }>;
    const row = rows[0];
    if (row && (row.value === "true" || row.value === "false")) {
      const enabled = row.value === "true";
      try {
        window.localStorage.setItem(CHRISTMAS_STORAGE_KEY, String(enabled));
      } catch {
        // Ignore
      }
      return { enabled, remoteFound: true };
    }
    return { enabled: getLocalChristmasMode(), remoteFound: true };
  } catch {
    return { enabled: getLocalChristmasMode(), remoteFound: false };
  }
}

/**
 * Persists `christmas_mode` locally (instant update across tabs in this browser)
 * and attempts to upsert into Supabase `site_settings` for all visitors globally.
 */
export async function saveChristmasMode(enabled: boolean): Promise<{
  enabled: boolean;
  remoteSynced: boolean;
  message?: string;
}> {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(CHRISTMAS_STORAGE_KEY, String(enabled));
    } catch {
      // Ignore
    }
    window.dispatchEvent(new CustomEvent(CHRISTMAS_EVENT_NAME, { detail: enabled }));
  }

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/site_settings?on_conflict=key`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates,return=minimal",
      },
      body: JSON.stringify({
        key: "christmas_mode",
        value: String(enabled),
      }),
    });

    if (res.ok) {
      return { enabled, remoteSynced: true };
    }
    return {
      enabled,
      remoteSynced: false,
      message: "Saved in this browser. Create the `site_settings` table in Supabase to sync globally for all visitors.",
    };
  } catch {
    return {
      enabled,
      remoteSynced: false,
      message: "Saved in this browser (could not reach Supabase).",
    };
  }
}

/**
 * Live React hook returning whether Christmas mode is active.
 * Updates instantaneously when toggled in /admin (same tab, other tabs, or remote reload).
 */
export function useChristmasMode(): boolean {
  const [enabled, setEnabled] = useState<boolean>(DEFAULT_CHRISTMAS_MODE);

  useEffect(() => {
    // 1. Apply local preference immediately on client mount
    setEnabled(getLocalChristmasMode());

    // 2. Sync with Supabase if site_settings exists
    let cancelled = false;
    fetchChristmasMode().then(({ enabled: remoteEnabled, remoteFound }) => {
      if (!cancelled && remoteFound) {
        setEnabled(remoteEnabled);
      }
    });

    // 3. Listen for instant updates from /admin in same or sibling tabs
    const onCustom = (e: Event) => {
      const detail = (e as CustomEvent<boolean>).detail;
      if (typeof detail === "boolean") setEnabled(detail);
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === CHRISTMAS_STORAGE_KEY && (e.newValue === "true" || e.newValue === "false")) {
        setEnabled(e.newValue === "true");
      }
    };

    window.addEventListener(CHRISTMAS_EVENT_NAME, onCustom);
    window.addEventListener("storage", onStorage);
    return () => {
      cancelled = true;
      window.removeEventListener(CHRISTMAS_EVENT_NAME, onCustom);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  return enabled;
}
