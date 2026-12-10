import React from "react";
import { useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();
  return (
    <footer style={{
      borderTop: "1px solid var(--border)",
      background: "var(--bg2)",
      padding: "18px 24px",
      marginTop: "auto",
    }}>
      <div style={{
        maxWidth: 1400, margin: "0 auto",
        display: "flex", flexWrap: "wrap",
        alignItems: "center", justifyContent: "space-between", gap: 12,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <span className="brand-mark">UT</span>
          <span style={{ fontSize: 11, color: "var(--text3)" }}>
            Universal Toolbox · Built in Kumasi by{" "}
            <a href="https://github.com/alpha-1-design" target="_blank" rel="noopener noreferrer"
              style={{ color: "var(--text2)", textDecoration: "none", fontWeight: 700 }}>Samuel Mensah</a>
          </span>
        </div>
        <div style={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          {[
            { label: "Updates", path: "/whats-new" },
            { label: "About",   path: "/about" },
            { label: "FAQ",     path: "/faq" },
            { label: "Privacy", path: "/privacy" },
          ].map(link => (
            <button key={link.path} onClick={() => navigate(link.path)}
              className="btn btn-ghost" style={{ fontSize: 11, minHeight: 30, padding: "3px 8px" }}>
              {link.label}
            </button>
          ))}
          <a href="https://github.com/alpha-1-design" target="_blank" rel="noopener noreferrer"
            className="btn btn-ghost" style={{ fontSize: 11, minHeight: 30, padding: "3px 8px" }}>
            GitHub
          </a>
          <a href="mailto:alphariansamuel@gmail.com"
            className="btn btn-ghost" style={{ fontSize: 11, minHeight: 30, padding: "3px 8px" }}>
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
