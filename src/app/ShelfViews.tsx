"use client";

import { useMemo, useState } from "react";

type LinkItem = {
  id: string;
  title: string | null;
  summary: string | null;
  mood: string | null;
  decay_score: number | null;
  created_at: string | null;
  url: string | null;
};

type ShelfViewsProps = {
  links: LinkItem[];
};

export function ShelfViews({ links }: ShelfViewsProps) {
  const [view, setView] = useState<"shelf" | "synapse">("shelf");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const nodeData = useMemo(() => {
    const width = 920;
    const height = 420;
    const cx = width / 2;
    const cy = height / 2;
    const radius = Math.max(120, Math.min(170, 60 + links.length * 12));
    const positioned = links.map((link, i) => {
      const angle = (i / Math.max(links.length, 1)) * Math.PI * 2;
      return {
        ...link,
        x: cx + Math.cos(angle) * radius,
        y: cy + Math.sin(angle) * radius,
      };
    });

    const edges: Array<{ from: string; to: string }> = [];
    for (let i = 0; i < positioned.length; i++) {
      for (let j = i + 1; j < positioned.length; j++) {
        if ((positioned[i].mood ?? "Neutral") === (positioned[j].mood ?? "Neutral")) {
          edges.push({ from: positioned[i].id, to: positioned[j].id });
        }
      }
    }

    return { width, height, positioned, edges };
  }, [links]);

  const hovered = nodeData.positioned.find((n) => n.id === hoveredId) ?? null;
  const selected = nodeData.positioned.find((n) => n.id === selectedId) ?? null;

  const getMoodColor = (mood: string) => {
    if (mood === "Educational") return "rgba(96, 165, 250, 0.75)";
    if (mood === "Chaotic") return "rgba(244, 114, 182, 0.75)";
    return "rgba(52, 211, 153, 0.7)";
  };

  return (
    <div>
      <div style={{ display: "inline-flex", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.16)", borderRadius: "12px", padding: "4px", marginBottom: "18px" }}>
        <button
          type="button"
          onClick={() => setView("shelf")}
          style={{
            border: "none",
            borderRadius: "8px",
            padding: "8px 14px",
            cursor: "pointer",
            background: view === "shelf" ? "rgba(125, 211, 252, 0.25)" : "transparent",
            color: "#e7ebff",
            fontWeight: 600
          }}
        >
          Shelf View
        </button>
        <button
          type="button"
          onClick={() => setView("synapse")}
          style={{
            border: "none",
            borderRadius: "8px",
            padding: "8px 14px",
            cursor: "pointer",
            background: view === "synapse" ? "rgba(125, 211, 252, 0.25)" : "transparent",
            color: "#e7ebff",
            fontWeight: 600
          }}
        >
          Synapse View
        </button>
      </div>

      {view === "shelf" ? (
        <div className="shelflife-grid" style={{ display: "grid", gap: "18px", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", alignItems: "stretch" }}>
          {links.map((link) => {
            const decay = Math.max(0, Math.min(100, Number(link.decay_score) || 0));
            const createdAt = link.created_at ? new Date(link.created_at).toISOString().slice(0,10) : "Unknown date";
            const mood = String(link.mood || "Neutral");
            const moodBg =
              mood === "Educational"
                ? "rgba(96, 165, 250, 0.22)"
                : mood === "Chaotic"
                  ? "rgba(244, 114, 182, 0.22)"
                  : "rgba(52, 211, 153, 0.2)";

            return (
              <div
                key={link.id}
                className="shelflife-card"
                style={{
                  border: "1px solid rgba(255,255,255,0.16)",
                  background: "linear-gradient(160deg, rgba(255,255,255,0.15), rgba(255,255,255,0.05))",
                  boxShadow: "0 18px 40px rgba(0,0,0,0.35)",
                  backdropFilter: "blur(12px)",
                  borderRadius: "16px",
                  padding: "18px",
                  transition: "transform 180ms ease, box-shadow 180ms ease"
                }}
              >
                <h2 style={{ margin: "0 0 10px", fontSize: "1.02rem", lineHeight: 1.35 }}>{link.title}</h2>
                <p style={{ margin: "0 0 14px", fontSize: "0.9rem", color: "rgba(231, 235, 255, 0.82)" }}>
                  {link.summary || "No summary available yet."}
                </p>

                <div style={{ display: "inline-flex", alignItems: "center", padding: "4px 10px", borderRadius: "999px", fontSize: "0.78rem", fontWeight: 600, background: moodBg, border: "1px solid rgba(255,255,255,0.22)", marginBottom: "14px" }}>
                  {mood}
                </div>

                <div style={{ marginBottom: "10px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", marginBottom: "6px", color: "rgba(231, 235, 255, 0.75)" }}>
                    <span>Decay</span>
                    <span>{decay}%</span>
                  </div>
                  <div style={{ height: "8px", borderRadius: "999px", background: "rgba(255,255,255,0.16)", overflow: "hidden" }}>
                    <div style={{ width: `${decay}%`, height: "100%", background: "linear-gradient(90deg, #7dd3fc, #a78bfa)" }} />
                  </div>
                </div>

                <p style={{ margin: "10px 0 14px", fontSize: "0.78rem", color: "rgba(231, 235, 255, 0.7)" }}>
                  Saved {createdAt}
                </p>

                <div style={{ display: "flex", gap: "8px" }}>
                  {["🔥", "💡", "👻", "😂"].map((emoji) => (
                    <button
                      key={`${link.id}-${emoji}`}
                      type="button"
                      style={{ border: "1px solid rgba(255,255,255,0.22)", background: "rgba(255,255,255,0.08)", color: "#f5f7ff", borderRadius: "10px", width: "34px", height: "34px", cursor: "pointer" }}
                      aria-label={`React ${emoji}`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div>
          <div style={{ position: "relative", width: "100%", maxWidth: `${nodeData.width}px`, height: `${nodeData.height}px`, borderRadius: "18px", border: "1px solid rgba(255,255,255,0.16)", background: "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))", backdropFilter: "blur(10px)", overflow: "hidden" }}>
            <svg width={nodeData.width} height={nodeData.height} style={{ position: "absolute", inset: 0 }}>
              {nodeData.edges.map((edge) => {
                const from = nodeData.positioned.find((n) => n.id === edge.from);
                const to = nodeData.positioned.find((n) => n.id === edge.to);
                if (!from || !to) return null;
                return (
                  <line
                    key={`${edge.from}-${edge.to}`}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke="rgba(167, 139, 250, 0.35)"
                    strokeWidth="1.2"
                  />
                );
              })}
            </svg>

            {nodeData.positioned.map((node) => {
              const mood = String(node.mood || "Neutral");
              return (
                <button
                  key={node.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(node.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setSelectedId(node.id)}
                  style={{
                    position: "absolute",
                    left: `${node.x - 10}px`,
                    top: `${node.y - 10}px`,
                    width: "20px",
                    height: "20px",
                    borderRadius: "50%",
                    border: "1px solid rgba(255,255,255,0.45)",
                    background: getMoodColor(mood),
                    boxShadow: "0 0 16px rgba(125, 211, 252, 0.45)",
                    cursor: "pointer"
                  }}
                  aria-label={`Open ${node.title ?? "link"} details`}
                />
              );
            })}

            {hovered && (
              <div style={{ position: "absolute", left: Math.min(nodeData.width - 250, hovered.x + 16), top: Math.max(8, hovered.y - 16), width: "240px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.2)", background: "rgba(5,8,18,0.86)", padding: "10px", pointerEvents: "none" }}>
                <p style={{ margin: "0 0 6px", fontWeight: 600, fontSize: "0.86rem" }}>{hovered.title}</p>
                <p style={{ margin: 0, fontSize: "0.78rem", color: "rgba(231, 235, 255, 0.8)" }}>{hovered.summary || "No summary available yet."}</p>
              </div>
            )}
          </div>

          {selected && (
            <div style={{ marginTop: "14px", maxWidth: `${nodeData.width}px`, borderRadius: "14px", border: "1px solid rgba(255,255,255,0.16)", background: "rgba(255,255,255,0.06)", padding: "14px" }}>
              <h3 style={{ margin: "0 0 8px" }}>{selected.title}</h3>
              <p style={{ margin: "0 0 10px", color: "rgba(231, 235, 255, 0.86)" }}>{selected.summary || "No summary available yet."}</p>
              {selected.url && (
                <a href={selected.url} target="_blank" rel="noreferrer" style={{ color: "#7dd3fc" }}>
                  Open link
                </a>
              )}
            </div>
          )}
        </div>
      )}

      <style>{`
        @media (min-width: 1024px) {
          .shelflife-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
          }
          .shelflife-card {
            min-height: 300px;
          }
        }
        .shelflife-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 24px 50px rgba(0, 0, 0, 0.45);
        }
      `}</style>
    </div>
  );
}
