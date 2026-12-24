import { createClient } from "@supabase/supabase-js";

// On Node.js < 22, global WebSocket is absent during SSR, which causes
// @supabase/realtime-js to throw on createClient() even when Realtime is unused.
// Provide a minimal inert transport only during SSR without native WebSocket;
// browsers, Node 22+, and Cloudflare Workers keep their native WebSocket.
const ssrTransport =
  typeof globalThis.WebSocket === "undefined"
    ? (class {
        static readonly CONNECTING = 0;
        static readonly OPEN = 1;
        static readonly CLOSING = 2;
        static readonly CLOSED = 3;
        readyState = 3;
        close() {}
        send() {}
        addEventListener() {}
        removeEventListener() {}
      } as unknown as typeof WebSocket)
    : undefined;

export const supabase = createClient(
  "https://vjoidsvqghfviiqluhcq.supabase.co",
  "sb_publishable_ej0zYqQqayLZA-cKafW2hQ_Wh81NmwT",
  {
    auth: {
      persistSession: typeof window !== "undefined",
      autoRefreshToken: typeof window !== "undefined",
    },
    ...(ssrTransport ? { realtime: { transport: ssrTransport } } : {}),
  },
);
