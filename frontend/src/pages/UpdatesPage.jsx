import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const CURRENT_VERSION = "2.1";
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

const UPDATES = [
  {
    version: "2.1",
    date: "2026-04-24",
    new: [
      "Added Automation, No-Code Tools, Browser Extensions, and Productivity Templates",
      "Added 40 new tools across those categories",
      "New Updates page for release notes",
      "Cmd/Ctrl + K now opens search from anywhere",
    ],
  },
  {
    version: "2.0",
    date: "2026-01-15",
    new: [
      "Redesigned the interface with dark and light themes",
      "Added more categories and tools",
      "Collections for grouping saved tools",
      "Installable as a PWA",
      "Side panel for opening tools without losing your place",
    ],
  },
  {
    version: "1.5",
    date: "2025-10-01",
    new: [
      "Added AI & Machine Learning tools",
      "Improved search and bookmarks",
      "Mobile navigation",
    ],
  },
  {
    version: "1.0",
    date: "2025-06-01",
    new: [
      "First public release",
      "Search, categories, and basic bookmarks",
    ],
  },
];

export default function UpdatesPage() {
  const navigate = useNavigate();
  const [hasNew, setHasNew] = useState(false);

  useEffect(() => {
    const lastOpened = localStorage.getItem("utb_updates_last_opened");
    const now = Date.now();
    if (!lastOpened || now - parseInt(lastOpened) >= SEVEN_DAYS_MS) setHasNew(true);
    localStorage.setItem("utb_updates_last_opened", now);
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.18 }}
      style={{ maxWidth: 700, margin: "0 auto", padding: "28px 24px 80px" }}>
      <button className="btn btn-ghost" style={{ marginBottom: 20, fontSize: 12, padding: "4px 8px" }}
        onClick={() => navigate(-1)}>← Back</button>

      {hasNew && (
        <div style={{
          marginBottom: 20, padding: "10px 14px", borderRadius: 10,
          background: "var(--accent-bg)", border: "1px solid var(--border)",
          color: "var(--accent)", fontSize: 13, fontWeight: 700,
        }}>
          There are release notes you have not seen yet.
        </div>
      )}

      <div style={{ marginBottom: 28 }}>
        <span className="section-index">Release notes</span>
        <h1 className="display" style={{ margin: "5px 0 4px", fontSize: 30 }}>What’s new</h1>
        <p style={{ margin: 0, fontSize: 12, color: "var(--text3)" }}>Current version: {CURRENT_VERSION}</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {UPDATES.map((update, i) => (
          <div key={update.version} className="card" style={{ padding: 20 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14, gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <span className="mono" style={{ fontWeight: 700, color: "var(--accent)" }}>v{update.version}</span>
                {i === 0 && <span className="tag tag-blue">Latest</span>}
              </div>
              <span className="catalog-meta">{update.date}</span>
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 7 }}>
              {update.new.map((item, j) => (
                <li key={j} style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.6 }}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 28, padding: 20, borderRadius: 12, background: "var(--bg2)", textAlign: "center" }}>
        <p style={{ margin: "0 0 12px", fontSize: 13, color: "var(--text2)" }}>
          Found a broken link or missing tool?
        </p>
        <a href="mailto:alphariansamuel@gmail.com" className="btn btn-primary" style={{ fontSize: 12 }}>
          Send feedback
        </a>
      </div>
    </motion.div>
  );
}

export { CURRENT_VERSION, SEVEN_DAYS_MS };

export function UpdatesPopup({ count, onClose }) {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  const dismiss = () => {
    setVisible(false);
    localStorage.setItem("utb_tool_count", count);
    onClose();
  };

  const openUpdates = () => {
    localStorage.setItem("utb_tool_count", count);
    navigate("/whats-new");
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div className="update-toast" role="status"
        initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "100%", opacity: 0 }}
        transition={{ type: "spring", stiffness: 280, damping: 28 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--text)" }}>The index grew.</div>
          <div className="catalog-meta" style={{ marginTop: 2 }}>{count} tools are in the catalogue now.</div>
        </div>
        <button onClick={openUpdates} className="btn btn-primary" style={{ fontSize: 12, padding: "7px 12px", minHeight: 34, whiteSpace: "nowrap" }}>
          See updates
        </button>
        <button onClick={dismiss} aria-label="Dismiss update notice"
          style={{ background: "none", border: "none", cursor: "pointer", padding: 4, color: "var(--text3)", fontSize: 17, lineHeight: 1 }}>×</button>
      </motion.div>
    </AnimatePresence>
  );
}
