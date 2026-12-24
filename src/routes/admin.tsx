import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, LogOut, Plus, Trash2, Globe, Instagram, Eye, EyeOff, RefreshCw, Snowflake } from "lucide-react";
import {
  getAdminProjects,
  addAdminProject,
  deleteAdminProject,
  getAdminReels,
  addAdminReel,
  deleteAdminReel,
  extractReelId,
  type AdminProject,
  type AdminReel,
} from "../lib/admin-store";
import {
  fetchChristmasMode,
  getLocalChristmasMode,
  saveChristmasMode,
} from "../lib/theme-settings";
import { supabase } from "../lib/supabase";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — ORU BOX by BUILDICY" }, { name: "robots", content: "noindex,nofollow" }] }),
  component: AdminPage,
});

const ADMIN_PASSWORD = "buildicy2025";
const COLOR_OPTIONS = ["peach", "blue", "green", "red", "lilac", "cream", "yellow", "pink"];

function AdminPage() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem("buildicy_admin") === "1");
  const [pw, setPw] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [pwError, setPwError] = useState(false);
  const [tab, setTab] = useState<"projects" | "reels">("projects");

  const [projects, setProjects] = useState<AdminProject[]>([]);
  const [reels, setReels] = useState<AdminReel[]>([]);
  const [christmasMode, setChristmasMode] = useState<boolean>(() => getLocalChristmasMode());
  const [themeSaving, setThemeSaving] = useState(false);
  const [themeStatus, setThemeStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const [projectForm, setProjectForm] = useState({ name: "", kind: "", url: "", image: "", color: "blue" });
  const [screenshotStatus, setScreenshotStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [reelForm, setReelForm] = useState({ urlOrId: "", creator: "", title: "", category: "", cover: "", video: "" });
  const [videoStatus, setVideoStatus] = useState<"idle" | "ok" | "err" | "uploading">("idle");

  async function handleVideoUpload(file: File) {
    setVideoStatus("uploading");
    try {
      const fileName = `reel-${Date.now()}.mp4`;
      const { error } = await supabase.storage.from("reels").upload(fileName, file, { upsert: true, contentType: "video/mp4" });
      if (error) throw error;
      const { data } = supabase.storage.from("reels").getPublicUrl(fileName);
      setReelForm((f) => ({ ...f, video: data.publicUrl }));
      setVideoStatus("ok");
    } catch {
      setVideoStatus("err");
    }
  }

  function getScreenshotUrl(url: string) {
    if (!url) return "";
    return `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=1280`;
  }

  function handleProjectUrlChange(url: string) {
    setProjectForm((f) => ({ ...f, url, image: url ? getScreenshotUrl(url) : "" }));
    setScreenshotStatus(url ? "loading" : "idle");
  }

  async function fetchData() {
    setLoading(true);
    setActionError(null);
    try {
      const [p, r, xmas] = await Promise.all([
        getAdminProjects(),
        getAdminReels(),
        fetchChristmasMode(),
      ]);
      setProjects(p);
      setReels(r);
      setChristmasMode(xmas.enabled);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Failed to load data from Supabase.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (authed) fetchData();
  }, [authed]);

  async function handleToggleChristmas() {
    const next = !christmasMode;
    setThemeSaving(true);
    setThemeStatus(null);
    setChristmasMode(next);
    const result = await saveChristmasMode(next);
    setThemeSaving(false);
    setThemeStatus(
      result.remoteSynced
        ? next
          ? "Christmas theme is ON and synced globally."
          : "Normal theme is active (Christmas effects OFF) and synced globally."
        : result.message ?? "Updated in this browser.",
    );
  }

  function login() {
    if (pw === ADMIN_PASSWORD) {
      sessionStorage.setItem("buildicy_admin", "1");
      setAuthed(true);
      setPwError(false);
    } else {
      setPwError(true);
    }
  }

  function logout() {
    sessionStorage.removeItem("buildicy_admin");
    setAuthed(false);
  }

  async function handleAddProject() {
    if (!projectForm.name || !projectForm.url) return;
    setSaving(true);
    setActionError(null);
    try {
      await addAdminProject({
        number: String(6 + projects.length + 1).padStart(2, "0"),
        name: projectForm.name,
        kind: projectForm.kind,
        url: projectForm.url,
        image: projectForm.image || getScreenshotUrl(projectForm.url),
        color: projectForm.color,
      });
      await fetchData();
      setProjectForm({ name: "", kind: "", url: "", image: "", color: "blue" });
      setScreenshotStatus("idle");
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Failed to save project to Supabase.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteProject(id: string) {
    setActionError(null);
    try {
      await deleteAdminProject(id);
      setProjects((p) => p.filter((x) => x.id !== id));
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Failed to delete project from Supabase.");
    }
  }

  async function handleAddReel() {
    if (!reelForm.urlOrId || !reelForm.creator) return;
    setSaving(true);
    setActionError(null);
    try {
      const reelId = extractReelId(reelForm.urlOrId);
      await addAdminReel({
        id: reelId,
        creator: reelForm.creator,
        title: reelForm.title,
        category: reelForm.category,
        cover: reelForm.cover,
        video: reelForm.video || null,
      });
      await fetchData();
      setReelForm({ urlOrId: "", creator: "", title: "", category: "", cover: "", video: "" });
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Failed to save reel to Supabase.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteReel(id: string) {
    setActionError(null);
    try {
      await deleteAdminReel(id);
      setReels((r) => r.filter((x) => x.id !== id));
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Failed to delete reel from Supabase.");
    }
  }

  if (!authed) {
    return (
      <div style={styles.loginWrap}>
        <div style={styles.loginBox}>
          <div style={styles.loginLogo}>ORU BOX<span style={{ color: "#f72585" }}>.</span></div>
          <p style={styles.loginSub}>BY BUILDICY · ADMIN PORTAL</p>
          <div style={styles.inputWrap}>
            <input
              type={showPw ? "text" : "password"}
              placeholder="Enter password"
              value={pw}
              onChange={(e) => { setPw(e.target.value); setPwError(false); }}
              onKeyDown={(e) => e.key === "Enter" && login()}
              style={{ ...styles.input, borderColor: pwError ? "#f72585" : "#333" }}
              autoFocus
            />
            <button type="button" onClick={() => setShowPw((v) => !v)} style={styles.eyeBtn}>
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {pwError && <p style={styles.error}>Wrong password.</p>}
          <button onClick={login} style={styles.loginBtn}>ENTER DASHBOARD</button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.shell}>
      <header style={styles.header}>
        <span style={styles.headerLogo}>ORU BOX<span style={{ color: "#f72585" }}>.</span> ADMIN</span>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button onClick={fetchData} style={styles.refreshBtn} title="Refresh data"><RefreshCw size={14} /></button>
          <a href="/" target="_blank" rel="noreferrer" style={styles.viewSiteBtn}>
            VIEW SITE <ArrowUpRight size={14} />
          </a>
          <button onClick={logout} style={styles.logoutBtn}><LogOut size={15} /> LOGOUT</button>
        </div>
      </header>

      <div style={styles.tabs}>
        <button onClick={() => setTab("projects")} style={{ ...styles.tab, ...(tab === "projects" ? styles.tabActive : {}) }}>
          <Globe size={15} /> WEBSITE PROJECTS
        </button>
        <button onClick={() => setTab("reels")} style={{ ...styles.tab, ...(tab === "reels" ? styles.tabActive : {}) }}>
          <Instagram size={15} /> REELS
        </button>
      </div>

      <div style={styles.content}>
        <div style={styles.themeCard}>
          <div style={styles.themeInfo}>
            <div style={styles.themeTitleRow}>
              <Snowflake size={16} color={christmasMode ? "#ffe082" : "#666"} />
              <span style={styles.themeTitle}>CHRISTMAS EFFECTS &amp; LOGO</span>
              <span
                style={{
                  ...styles.themeBadge,
                  background: christmasMode ? "rgba(255, 193, 7, 0.16)" : "rgba(255, 255, 255, 0.06)",
                  borderColor: christmasMode ? "#ffc107" : "#333",
                  color: christmasMode ? "#ffd54f" : "#888",
                }}
              >
                {christmasMode ? "ON · CHRISTMAS" : "OFF · NORMAL"}
              </span>
            </div>
            <p style={styles.themeDesc}>
              {christmasMode
                ? "Showing the Christmas logo, falling snowflakes, twinkling fairy lights, Santa hat, and festive hero frame."
                : "Showing the standard ORU BOX website with original logos and no seasonal effects."}
            </p>
            {themeStatus && <p style={styles.themeStatus}>{themeStatus}</p>}
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={christmasMode}
            aria-label="Toggle Christmas effects"
            disabled={themeSaving}
            onClick={handleToggleChristmas}
            style={{
              ...styles.toggleTrack,
              background: christmasMode ? "#f59e0b" : "#262626",
              borderColor: christmasMode ? "#ffd54f" : "#3f3f3f",
              opacity: themeSaving ? 0.7 : 1,
            }}
          >
            <span
              style={{
                ...styles.toggleThumb,
                transform: christmasMode ? "translateX(26px)" : "translateX(0px)",
              }}
            />
          </button>
        </div>

        {actionError && <p style={{ ...styles.error, marginBottom: 16, textAlign: "left" }}>{actionError}</p>}
        {loading && <p style={styles.hint}>Loading...</p>}

        {tab === "projects" && !loading && (
          <>
            <div style={styles.formCard}>
              <h2 style={styles.formTitle}><Plus size={16} /> ADD NEW PROJECT</h2>
              <div style={styles.formGrid}>
                <input placeholder="Project name *" value={projectForm.name} onChange={(e) => setProjectForm((f) => ({ ...f, name: e.target.value }))} style={styles.field} />
                <input placeholder="Category (e.g. Food / E-commerce)" value={projectForm.kind} onChange={(e) => setProjectForm((f) => ({ ...f, kind: e.target.value }))} style={styles.field} />
                <div style={{ gridColumn: "1 / -1" }}>
                  <input
                    placeholder="Live URL * (https://...) — screenshot auto-extracts"
                    value={projectForm.url}
                    onChange={(e) => handleProjectUrlChange(e.target.value)}
                    style={styles.field}
                  />
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <input
                    placeholder="Custom screenshot image URL (optional override)"
                    value={projectForm.image}
                    onChange={(e) => {
                      setProjectForm((f) => ({ ...f, image: e.target.value }));
                      setScreenshotStatus(e.target.value ? "loading" : "idle");
                    }}
                    style={styles.field}
                  />
                </div>
                <select value={projectForm.color} onChange={(e) => setProjectForm((f) => ({ ...f, color: e.target.value }))} style={styles.field}>
                  {COLOR_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              {projectForm.url && (
                <div style={{ marginBottom: 20 }}>
                  <p style={styles.hint}>
                    {screenshotStatus === "loading" && "⏳ Extracting screenshot..."}
                    {screenshotStatus === "ok" && "✅ Screenshot extracted — looks good!"}
                    {screenshotStatus === "err" && "⚠️ Couldn't load screenshot. You can still add the project."}
                  </p>
                  <img
                    src={projectForm.image}
                    alt="Website screenshot preview"
                    onLoad={() => setScreenshotStatus("ok")}
                    onError={() => setScreenshotStatus("err")}
                    style={{ width: "100%", maxWidth: 480, height: 280, objectFit: "cover", borderRadius: 10, border: "1px solid #2a2a2a", display: "block" }}
                  />
                </div>
              )}
              <button onClick={handleAddProject} disabled={saving} style={styles.addBtn}>
                <Plus size={15} /> {saving ? "SAVING..." : "ADD PROJECT"}
              </button>
            </div>

            <div style={styles.listSection}>
              <h3 style={styles.listTitle}>ADDED PROJECTS ({projects.length})</h3>
              {projects.length === 0 && <p style={styles.empty}>No projects added yet. They'll appear on the homepage once added.</p>}
              {projects.map((p) => {
                const thumbSrc =
                  !p.image || p.image.includes("mini.s-shot.ru") || p.image.includes("thum.io")
                    ? getScreenshotUrl(p.url)
                    : p.image;
                return (
                  <div key={p.id} style={styles.listItem}>
                    {thumbSrc && <img src={thumbSrc} alt={p.name} style={styles.thumb} onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />}
                    <div style={{ flex: 1 }}>
                      <strong style={{ color: "#fff" }}>{p.name}</strong>
                      <span style={styles.listMeta}>{p.kind}</span>
                      <a href={p.url} target="_blank" rel="noreferrer" style={styles.listLink}>{p.url} <ArrowUpRight size={12} /></a>
                    </div>
                    <button onClick={() => handleDeleteProject(p.id)} style={styles.deleteBtn}><Trash2 size={15} /></button>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {tab === "reels" && !loading && (
          <>
            <div style={styles.formCard}>
              <h2 style={styles.formTitle}><Plus size={16} /> ADD NEW REEL</h2>
              <p style={styles.hint}>Paste the full Instagram reel URL or just the reel ID — it auto-extracts.</p>
              <div style={styles.formGrid}>
                <div style={{ gridColumn: "1 / -1" }}>
                  <input
                    placeholder="Instagram Reel URL * (https://www.instagram.com/reel/...)"
                    value={reelForm.urlOrId}
                    onChange={(e) => { setReelForm((f) => ({ ...f, urlOrId: e.target.value })); }}
                    style={styles.field}
                  />
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <p style={styles.hint}>Upload the MP4 from your device — video will play natively on the site 🎬</p>
                  <label style={videoStatus === "ok" ? { ...styles.uploadBtn, borderColor: "#4ade80", color: "#4ade80" } : styles.uploadBtn}>
                    {videoStatus === "uploading" ? "⏳ UPLOADING..." : videoStatus === "ok" ? "✅ VIDEO READY — change file" : "⬆ UPLOAD MP4"}
                    <input type="file" accept="video/mp4,video/*" style={{ display: "none" }}
                      onChange={(e) => { const f = e.target.files?.[0]; if (f) handleVideoUpload(f); }} />
                  </label>
                  {videoStatus === "ok" && reelForm.video && (
                    <video src={reelForm.video} controls style={{ width: 200, borderRadius: 10, marginTop: 10, display: "block" }} />
                  )}
                  {videoStatus === "err" && (
                    <p style={{ ...styles.hint, color: "#f72585", marginTop: 6 }}>❌ Upload failed — make sure the "reels" bucket exists in Supabase Storage and is set to Public.</p>
                  )}
                </div>
                <input placeholder="Creator / Client name *" value={reelForm.creator} onChange={(e) => setReelForm((f) => ({ ...f, creator: e.target.value }))} style={styles.field} />
                <input placeholder="Category (e.g. Fashion boutique)" value={reelForm.category} onChange={(e) => setReelForm((f) => ({ ...f, category: e.target.value }))} style={styles.field} />
                <input placeholder="Reel title / caption" value={reelForm.title} onChange={(e) => setReelForm((f) => ({ ...f, title: e.target.value }))} style={{ ...styles.field, gridColumn: "1 / -1" }} />
                <input placeholder="Cover image URL (optional)" value={reelForm.cover} onChange={(e) => setReelForm((f) => ({ ...f, cover: e.target.value }))} style={{ ...styles.field, gridColumn: "1 / -1" }} />
              </div>
              {reelForm.urlOrId && (
                <div style={{ marginBottom: 20 }}>
                  <p style={styles.hint}>PREVIEW — Reel ID: <strong style={{ color: "#f0e040" }}>{extractReelId(reelForm.urlOrId)}</strong></p>
                  <iframe
                    title="Reel preview"
                    src={`https://www.instagram.com/reel/${extractReelId(reelForm.urlOrId)}/embed/`}
                    style={{ width: 220, height: 380, border: "none", borderRadius: 12 }}
                    loading="lazy"
                  />
                </div>
              )}
              <button onClick={handleAddReel} disabled={saving} style={styles.addBtn}>
                <Plus size={15} /> {saving ? "SAVING..." : "ADD REEL"}
              </button>
            </div>

            <div style={styles.listSection}>
              <h3 style={styles.listTitle}>ADDED REELS ({reels.length})</h3>
              {reels.length === 0 && <p style={styles.empty}>No reels added yet. They'll appear in the Reels section once added.</p>}
              {reels.map((r) => (
                <div key={r.id} style={styles.listItem}>
                  {r.cover
                    ? <img src={r.cover} alt={r.creator} style={styles.thumb} />
                    : <div style={{ ...styles.thumb, background: "#1a1a1a", display: "flex", alignItems: "center", justifyContent: "center" }}><Instagram size={20} color="#f72585" /></div>
                  }
                  <div style={{ flex: 1 }}>
                    <strong style={{ color: "#fff" }}>{r.creator}</strong>
                    <span style={styles.listMeta}>{r.category}</span>
                    <span style={styles.listMeta}>{r.title}</span>
                    <a href={`https://www.instagram.com/reel/${r.id}/`} target="_blank" rel="noreferrer" style={styles.listLink}>
                      instagram.com/reel/{r.id} <ArrowUpRight size={12} />
                    </a>
                  </div>
                  <button onClick={() => handleDeleteReel(r.id)} style={styles.deleteBtn}><Trash2 size={15} /></button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  loginWrap: { minHeight: "100vh", background: "#0a0a0a", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Space Grotesk', sans-serif" },
  loginBox: { background: "#111", border: "1px solid #222", borderRadius: 16, padding: "48px 40px", width: "100%", maxWidth: 380, textAlign: "center" },
  loginLogo: { fontSize: 32, fontWeight: 900, color: "#fff", letterSpacing: "-1px", fontFamily: "'Barlow Condensed', sans-serif" },
  loginSub: { color: "#555", fontSize: 11, letterSpacing: 3, marginTop: 4, marginBottom: 32 },
  inputWrap: { position: "relative", marginBottom: 8 },
  input: { width: "100%", background: "#0a0a0a", border: "1px solid #333", borderRadius: 8, padding: "12px 40px 12px 14px", color: "#fff", fontSize: 14, outline: "none", boxSizing: "border-box" },
  eyeBtn: { position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#555", cursor: "pointer", padding: 0 },
  error: { color: "#f72585", fontSize: 12, marginBottom: 12 },
  loginBtn: { width: "100%", background: "#f0e040", color: "#0a0a0a", border: "none", borderRadius: 8, padding: "13px 0", fontWeight: 700, fontSize: 13, letterSpacing: 1.5, cursor: "pointer", marginTop: 8 },
  shell: { minHeight: "100vh", background: "#0a0a0a", fontFamily: "'Space Grotesk', sans-serif", color: "#fff" },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 32px", borderBottom: "1px solid #1a1a1a", position: "sticky", top: 0, background: "#0a0a0a", zIndex: 100 },
  headerLogo: { fontSize: 22, fontWeight: 900, letterSpacing: "-0.5px", fontFamily: "'Barlow Condensed', sans-serif" },
  refreshBtn: { background: "none", border: "1px solid #2a2a2a", color: "#555", borderRadius: 6, padding: "6px 8px", cursor: "pointer" },
  viewSiteBtn: { display: "flex", alignItems: "center", gap: 5, color: "#f0e040", fontSize: 12, fontWeight: 700, letterSpacing: 1, textDecoration: "none", border: "1px solid #f0e040", borderRadius: 6, padding: "6px 12px" },
  logoutBtn: { display: "flex", alignItems: "center", gap: 6, background: "none", border: "1px solid #333", color: "#888", borderRadius: 6, padding: "6px 12px", fontSize: 12, fontWeight: 600, cursor: "pointer", letterSpacing: 0.5 },
  tabs: { display: "flex", gap: 0, borderBottom: "1px solid #1a1a1a", padding: "0 32px" },
  tab: { display: "flex", alignItems: "center", gap: 7, background: "none", border: "none", borderBottom: "2px solid transparent", color: "#555", padding: "16px 20px", fontSize: 12, fontWeight: 700, letterSpacing: 1.5, cursor: "pointer", transition: "color 0.2s" },
  tabActive: { color: "#f0e040", borderBottomColor: "#f0e040" },
  content: { maxWidth: 860, margin: "0 auto", padding: "32px 24px" },
  formCard: { background: "#111", border: "1px solid #1e1e1e", borderRadius: 14, padding: "28px 28px 24px" },
  formTitle: { display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 700, letterSpacing: 2, color: "#f0e040", marginBottom: 20 },
  hint: { color: "#555", fontSize: 12, marginBottom: 16 },
  formGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 },
  field: { background: "#0a0a0a", border: "1px solid #2a2a2a", borderRadius: 8, padding: "11px 14px", color: "#fff", fontSize: 13, outline: "none", width: "100%", boxSizing: "border-box" as const },
  addBtn: { display: "flex", alignItems: "center", gap: 7, background: "#f72585", color: "#fff", border: "none", borderRadius: 8, padding: "11px 22px", fontWeight: 700, fontSize: 12, letterSpacing: 1.5, cursor: "pointer" },
  uploadBtn: { display: "inline-block", background: "#111", border: "1px dashed #f0e040", color: "#f0e040", borderRadius: 8, padding: "11px 22px", fontWeight: 700, fontSize: 12, letterSpacing: 1.5, cursor: "pointer", marginTop: 8 },
  listSection: { marginTop: 32 },
  listTitle: { fontSize: 11, fontWeight: 700, letterSpacing: 2.5, color: "#555", marginBottom: 16 },
  empty: { color: "#333", fontSize: 13, padding: "24px 0" },
  listItem: { display: "flex", alignItems: "flex-start", gap: 14, padding: "16px 0", borderBottom: "1px solid #1a1a1a" },
  thumb: { width: 64, height: 64, objectFit: "cover" as const, borderRadius: 8, flexShrink: 0 },
  listMeta: { display: "block", color: "#555", fontSize: 12, marginTop: 2 },
  listLink: { display: "flex", alignItems: "center", gap: 3, color: "#f0e040", fontSize: 11, marginTop: 4, textDecoration: "none" },
  deleteBtn: { background: "none", border: "1px solid #2a2a2a", color: "#555", borderRadius: 6, padding: "6px 8px", cursor: "pointer", flexShrink: 0 },
  themeCard: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, flexWrap: "wrap" as const, background: "#111", border: "1px solid #252525", borderRadius: 14, padding: "20px 24px", marginBottom: 24 },
  themeInfo: { flex: "1 1 280px", minWidth: 0 },
  themeTitleRow: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" as const },
  themeTitle: { fontSize: 12, fontWeight: 800, letterSpacing: 1.8, color: "#fff" },
  themeBadge: { fontSize: 10, fontWeight: 800, letterSpacing: 1.2, border: "1px solid", borderRadius: 999, padding: "3px 10px" },
  themeDesc: { color: "#8a8a8a", fontSize: 12.5, lineHeight: 1.5, margin: "8px 0 0" },
  themeStatus: { color: "#f0e040", fontSize: 11.5, margin: "8px 0 0" },
  toggleTrack: { position: "relative" as const, width: 58, height: 32, borderRadius: 999, border: "1.5px solid", padding: 3, cursor: "pointer", flexShrink: 0, transition: "background 0.25s ease, border-color 0.25s ease" },
  toggleThumb: { display: "block", width: 24, height: 24, borderRadius: "50%", background: "#fff", boxShadow: "0 2px 6px rgba(0,0,0,0.35)", transition: "transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)" },
};
