import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useApp } from "../context/AppContext";
import { filterTools, createFuzzySearch } from "../lib/search";
import ToolCard from "../components/ToolCard";
import CategoryIcon from "../components/CategoryIcon";

const FEATURED_CATEGORIES = [
  "ai", "design", "dev", "productivity", "image",
  "video", "pdf", "security", "utils", "power-tools",
  "learning", "automation",
];

const QUICK_CATEGORIES = [
  { id: "ai", label: "AI" },
  { id: "design", label: "Design" },
  { id: "dev", label: "Developer tools" },
  { id: "pdf", label: "PDF" },
];

function SectionHeader({ index, title, sub, action, onAction }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 16, marginBottom: 14 }}>
      <div>
        {index && <span className="section-index">{index}</span>}
        <h2 className="section-title">{title}</h2>
        {sub && <p className="section-note">{sub}</p>}
      </div>
      {action && (
        <button className="btn btn-ghost" style={{ fontSize: 12, flexShrink: 0 }} onClick={onAction}>
          {action} <span aria-hidden="true">↗</span>
        </button>
      )}
    </div>
  );
}

function ShuffleIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/>
      <polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/>
      <line x1="4" y1="4" x2="9" y2="9"/>
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <circle cx="7" cy="7" r="5"/><line x1="12" y1="12" x2="14.5" y2="14.5"/>
    </svg>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const { tools, categories } = useApp();
  const [query, setQuery] = useState("");

  const searched = useMemo(() => filterTools(tools, query), [query, tools]);
  const fuzzy = useMemo(() => createFuzzySearch(tools), [tools]);
  const suggestions = useMemo(
    () => (query.trim() && searched.length === 0 ? fuzzy(query, 6) : []),
    [query, searched.length, fuzzy]
  );

  const featured = useMemo(() => tools.filter(t => t.featured).slice(0, 8), [tools]);
  const recentTools = useMemo(() => [...tools].reverse().slice(0, 4), [tools]);
  const creatorTools = useMemo(() => tools.filter(t => t.category === "alpha-1-design"), [tools]);
  const creatorCat = categories.find(c => c.id === "alpha-1-design");

  const categoryCards = useMemo(() => {
    return FEATURED_CATEGORIES
      .map(id => categories.find(c => c.id === id))
      .filter(Boolean);
  }, [categories]);

  const pickTool = () => {
    const tool = tools[Math.floor(Math.random() * tools.length)];
    if (tool) navigate(`/tool/${tool.id}`);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.18 }}>
      <section className="hero-panel" style={{ padding: "42px 32px 36px" }}>
        <div style={{ maxWidth: 820, position: "relative" }}>
          <span className="section-index">The web tool index</span>
          <h1 className="display" style={{ margin: "10px 0 12px", fontSize: "clamp(38px, 6vw, 62px)", lineHeight: 1.03 }}>
            Find the right tool faster.
          </h1>
          <p style={{ margin: "0 0 24px", fontSize: 15, color: "var(--text2)", lineHeight: 1.65, maxWidth: 560 }}>
            {tools.length} tools in {categories.length} categories. Search by name, task or tag. Save the ones you use.
          </p>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            <div className="hero-search" style={{ position: "relative", flex: "1 1 320px", maxWidth: 560 }}>
              <span style={{ position: "absolute", left: 15, top: "50%", transform: "translateY(-50%)", color: "var(--text3)", display: "flex" }}>
                <SearchIcon />
              </span>
              <input
                id="hero-search"
                className="input"
                placeholder="Try ‘background remover’ or ‘PDF merge’"
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "var(--text3)", cursor: "pointer", fontSize: 20, lineHeight: 1 }}
                >
                  ×
                </button>
              )}
            </div>
            <button className="btn btn-secondary" style={{ height: 52, padding: "0 16px" }} onClick={pickTool}>
              <ShuffleIcon /> Pick for me
            </button>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 7, marginTop: 16 }}>
            <span className="catalog-meta" style={{ marginRight: 2 }}>Popular</span>
            {QUICK_CATEGORIES.map(cat => (
              <button key={cat.id} className="quick-link" onClick={() => navigate(`/category/${cat.id}`)}>
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="home-content">
        {query && (
          <section style={{ marginBottom: 44 }}>
            <SectionHeader index="Search" title={`Results for “${query}”`} sub={`${searched.length} tools found`} />
            {searched.length === 0 ? (
              <div style={{ textAlign: "center", padding: "48px 0", color: "var(--text3)" }}>
                <p style={{ margin: "0 0 4px" }}>No exact matches for “{query}”.</p>
                {suggestions.length > 0 && (
                  <>
                    <p style={{ margin: "18px 0 12px", fontSize: 13, fontWeight: 700, color: "var(--text)" }}>Did you mean?</p>
                    <div className="tool-grid" style={{ textAlign: "left" }}>
                      {suggestions.map(t => <ToolCard key={t.id} tool={t} />)}
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="tool-grid">{searched.map(t => <ToolCard key={t.id} tool={t} />)}</div>
            )}
          </section>
        )}

        {!query && (
          <>
            <section style={{ marginBottom: 44 }}>
              <div className="creator-strip">
                <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, flexWrap: "wrap" }}>
                  <div>
                    <span className="section-index">From the studio</span>
                    <h2 className="section-title" style={{ fontSize: 23 }}>Built by Alpha-1 Design</h2>
                    <p className="section-note">A few projects, in one place.</p>
                  </div>
                  {creatorCat && (
                    <button className="btn btn-secondary" onClick={() => navigate(`/category/${creatorCat.id}`)}>
                      All projects <span aria-hidden="true">↗</span>
                    </button>
                  )}
                </div>
              </div>
              <div className="tool-grid" style={{ marginTop: 12 }}>
                {creatorTools.slice(0, 4).map(t => <ToolCard key={t.id} tool={t} />)}
              </div>
            </section>

            <section style={{ marginBottom: 44 }}>
              <SectionHeader
                index="01 / Categories"
                title="Browse by category"
                sub={`${categories.length} sections in the index`}
                action="All categories"
                onAction={() => navigate("/browse")}
              />
              <div className="category-rail">
                {categoryCards.map(cat => {
                  const count = tools.filter(t => t.category === cat.id).length;
                  return (
                    <button key={cat.id} className="category-card" onClick={() => navigate(`/category/${cat.id}`)}>
                      <CategoryIcon icon={cat.icon} size={22} color={cat.color} />
                      <span className="category-name">{cat.name}</span>
                      <span className="category-count">{count} tools</span>
                    </button>
                  );
                })}
              </div>
            </section>

            <section style={{ marginBottom: 44 }}>
              <SectionHeader
                index="02 / Featured"
                title="Good starting points"
                sub="Tools worth opening first"
                action="View all"
                onAction={() => navigate("/featured")}
              />
              <div className="tool-grid">{featured.map(t => <ToolCard key={t.id} tool={t} />)}</div>
            </section>

            <section style={{ marginBottom: 44 }}>
              <SectionHeader
                index="03 / Recently added"
                title="New in the index"
                sub="The latest tools added"
                action="See all"
                onAction={() => navigate("/browse")}
              />
              <div className="tool-grid">{recentTools.map(t => <ToolCard key={t.id} tool={t} />)}</div>
            </section>
          </>
        )}
      </div>
    </motion.div>
  );
}
