import React, { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { createFuzzySearch } from "../lib/search";

const RECENT_KEY = "utb_recent";

function MenuIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/>
    </svg>
  );
}

function SearchIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <circle cx="7" cy="7" r="5"/><line x1="12" y1="12" x2="14.5" y2="14.5"/>
    </svg>
  );
}

function ShuffleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/>
      <polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/>
      <line x1="4" y1="4" x2="9" y2="9"/>
    </svg>
  );
}

function MoonIcon({ dark }) {
  return dark ? (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/>
      <line x1="4.9" y1="4.9" x2="6.3" y2="6.3"/><line x1="17.7" y1="17.7" x2="19.1" y2="19.1"/>
      <line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/>
      <line x1="4.9" y1="19.1" x2="6.3" y2="17.7"/><line x1="17.7" y1="6.3" x2="19.1" y2="4.9"/>
    </svg>
  ) : (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}

function BookmarkIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
    </svg>
  );
}

export default function Navbar() {
  const navigate = useNavigate();
  const { tools, dark, setDark, sidebarOpen, setSidebarOpen } = useApp();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [recent, setRecent] = useState(() => {
    try { return JSON.parse(localStorage.getItem(RECENT_KEY) || "[]"); } catch { return []; }
  });
  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);
  const wrapRef = useRef(null);

  const search = useMemo(() => createFuzzySearch(tools), [tools]);

  useEffect(() => {
    const q = query.trim();
    if (!q) { setResults([]); return; }
    setResults(search(q, 8));
  }, [query, search]);

  useEffect(() => {
    const handler = e => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
      if (e.key === "Escape") {
        setOpen(false); setQuery(""); inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    const handler = e => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const pushRecent = id => {
    setRecent(prev => {
      const next = [id, ...prev.filter(x => x !== id)].slice(0, 6);
      try { localStorage.setItem(RECENT_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  };

  const select = tool => {
    pushRecent(tool.id);
    setQuery(""); setResults([]); setOpen(false); navigate(`/tool/${tool.id}`);
  };

  const focusHeroSearch = () => {
    const el = document.getElementById("hero-search");
    if (el) { el.scrollIntoView({ behavior: "smooth", block: "center" }); el.focus(); }
    else navigate("/");
  };

  const pickTool = () => navigate(`/tool/${tools[Math.floor(Math.random() * tools.length)].id}`);
  const recentTools = recent.map(id => tools.find(t => t.id === id)).filter(Boolean);

  return (
    <header className="app-nav" style={{
      height: 56, background: "var(--nav)", borderBottom: "1px solid var(--border)",
      display: "flex", alignItems: "center", padding: "0 14px", gap: 10,
      position: "sticky", top: 0, zIndex: 30, flexShrink: 0,
      backdropFilter: "blur(12px)",
    }}>
      <button className="btn btn-ghost nav-icon-only sidebar-toggle" style={{ padding: "6px 8px" }}
        onClick={() => setSidebarOpen(p => !p)} title={sidebarOpen ? "Hide sidebar" : "Show sidebar"}
        aria-label={sidebarOpen ? "Hide sidebar" : "Show sidebar"}>
        <MenuIcon />
      </button>

      <button className="btn btn-ghost nav-icon-only" style={{ padding: "6px 8px" }}
        onClick={() => navigate("/")} title="Home" aria-label="Home">
        <span className="brand-mark">UT</span>
      </button>

      <span onClick={() => navigate("/")} className="brand-word" style={{ fontWeight: 800, fontSize: 13, color: "var(--text)", cursor: "pointer", whiteSpace: "nowrap", userSelect: "none" }}>
        Universal Toolbox
      </span>

      <div ref={wrapRef} className="nav-search" style={{ position: "relative", flex: 1, maxWidth: 460, marginLeft: 10 }}>
        <div style={{ position: "relative" }}>
          <span style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: "var(--text3)", display: "flex" }}>
            <SearchIcon />
          </span>
          <input
            ref={inputRef}
            className="input"
            value={query}
            onChange={e => { setQuery(e.target.value); setOpen(true); }}
            onFocus={() => setOpen(true)}
            placeholder="Search the index…"
            style={{ paddingLeft: 32, paddingRight: 46, minHeight: 36 }}
          />
          {query ? (
            <button onClick={() => { setQuery(""); setResults([]); }} aria-label="Clear search"
              style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--text3)", fontSize: 17, lineHeight: 1 }}>×</button>
          ) : (
            <kbd style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", fontFamily: "var(--mono)", fontSize: 9, background: "var(--bg2)", border: "1px solid var(--border)", color: "var(--text3)", padding: "2px 5px", borderRadius: 4 }}>⌘K</kbd>
          )}
        </div>

        {open && (results.length > 0 || (!query.trim() && recentTools.length > 0)) && (
          <div style={{
            position: "absolute", top: "calc(100% + 6px)", left: 0, right: 0,
            background: "var(--card)", border: "1px solid var(--card-border)", borderRadius: 12,
            overflow: "hidden", boxShadow: "var(--shadow-lg)", zIndex: 60,
          }}>
            {!query.trim() && recentTools.length > 0 && (
              <>
                <div style={{ padding: "9px 13px 5px" }} className="catalog-meta">Recent</div>
                {recentTools.map(tool => (
                  <div key={tool.id} onMouseDown={() => select(tool)}
                    style={{ display: "flex", alignItems: "center", gap: 9, padding: "9px 13px", cursor: "pointer", borderBottom: "1px solid var(--border)" }}
                    onMouseEnter={e => e.currentTarget.style.background = "var(--bg2)"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                    <div className="tool-avatar" style={{ width: 28, height: 28, fontSize: 11, background: tool.color + "18", color: tool.color }}>{tool.name[0]}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text)" }}>{tool.name}</div>
                      <div style={{ fontSize: 10, color: "var(--text3)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{tool.desc}</div>
                    </div>
                  </div>
                ))}
              </>
            )}
            {results.map((tool, i) => (
              <div key={tool.id} onMouseDown={() => select(tool)}
                style={{ display: "flex", alignItems: "center", gap: 9, padding: "9px 13px", cursor: "pointer", borderBottom: i < results.length - 1 ? "1px solid var(--border)" : "none" }}
                onMouseEnter={e => e.currentTarget.style.background = "var(--bg2)"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                <div className="tool-avatar" style={{ width: 28, height: 28, fontSize: 11, background: tool.color + "18", color: tool.color }}>{tool.name[0]}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text)" }}>{tool.name}</div>
                  <div style={{ fontSize: 10, color: "var(--text3)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{tool.desc}</div>
                </div>
                <span className="catalog-meta">{tool.category}</span>
              </div>
            ))}
            <div style={{ padding: "8px 13px", borderTop: "1px solid var(--border)" }} className="catalog-meta">
              {results.length} results
            </div>
          </div>
        )}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 2, marginLeft: "auto", flexShrink: 0 }}>
        <button className="btn btn-ghost nav-icon-only" onClick={focusHeroSearch} title="Search" aria-label="Search">
          <SearchIcon size={17} />
        </button>
        <button className="btn btn-ghost" style={{ padding: "6px 10px" }} onClick={pickTool} title="Pick a tool">
          <ShuffleIcon /> <span className="nav-label">Pick</span>
        </button>
        <button className="btn btn-ghost nav-icon-only" onClick={() => setDark(p => !p)} title={dark ? "Light mode" : "Dark mode"} aria-label={dark ? "Light mode" : "Dark mode"}>
          <MoonIcon dark={dark} />
        </button>
        <button className="btn btn-ghost nav-icon-only" onClick={() => navigate("/bookmarks")} title="Saved tools" aria-label="Saved tools">
          <BookmarkIcon />
        </button>
      </div>
    </header>
  );
}
