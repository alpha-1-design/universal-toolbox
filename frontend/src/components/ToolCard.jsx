import React from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function ToolCard({ tool }) {
  const navigate = useNavigate();
  const { toggleBookmark, isBookmarked, openPanel } = useApp();
  const saved = isBookmarked(tool.id);

  return (
    <div
      className={`card card-hover catalog-card${tool.featured ? " featured" : ""}`}
      onClick={() => navigate(`/tool/${tool.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); navigate(`/tool/${tool.id}`); } }}
      style={{ padding: 16, display: "flex", flexDirection: "column", gap: 11 }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
          <div className="tool-avatar" style={{ background: tool.color + "18", color: tool.color }}>
            {tool.name[0]}
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: 13, color: "var(--text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {tool.name}
            </div>
            <div className="catalog-meta" style={{ marginTop: 2 }}>{tool.category}</div>
          </div>
        </div>
        <button
          onClick={e => { e.stopPropagation(); toggleBookmark(tool.id); }}
          aria-label={saved ? `Remove ${tool.name} from saved` : `Save ${tool.name}`}
          title={saved ? "Remove saved tool" : "Save tool"}
          style={{ background: "none", border: "none", cursor: "pointer", padding: 4, color: saved ? "var(--accent)" : "var(--text3)", flexShrink: 0, borderRadius: 6, transition: "color 150ms ease" }}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
          </svg>
        </button>
      </div>

      <p style={{ fontSize: 12, color: "var(--text2)", margin: 0, lineHeight: 1.6,
        display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
        {tool.desc}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: "auto" }}>
        {tool.tags.slice(0, 2).map(tag => <span key={tag} className="tag">{tag}</span>)}
        {tool.free ? <span className="tag tag-green">Free</span> : <span className="tag tag-orange">Paid</span>}
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 10, borderTop: "1px solid var(--border)" }}>
        <span className="catalog-meta">{tool.platforms ? tool.platforms.join(" · ") : "Web tool"}</span>
        <button
          className="btn btn-secondary"
          style={{ fontSize: 11, minHeight: 30, padding: "4px 10px" }}
          onClick={e => { e.stopPropagation(); openPanel(tool.url, tool.name); }}
        >
          Open
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
