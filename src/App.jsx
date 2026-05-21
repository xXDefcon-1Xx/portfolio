import { useState, useEffect } from "react";

const projects = [
  {
    id: 1,
    title: "Task Manager MCP",
    subtitle: "Personal productivity at AI speed",
    description:
      "A local MCP server in Python that connects to Claude Desktop and lets AI agents manage a real SQLite task database. Exposes 7 tools for full CRUD operations, due date tracking, overdue alerting, and automatic schema migration for zero-downtime updates.",
    tech: ["Python 3.14", "FastMCP 3.3.1", "SQLite", "Claude Desktop"],
    tags: ["Productivity", "Local-first"],
    status: "Live",
    highlights: [
      "7 tools: add, list, get, update, delete, overdue & due-soon queries",
      "Natural language date parsing — e.g. 'this Friday' auto-converts to a date",
      "Overdue task flagging with automatic alerts",
      "SQLite schema migration — zero data loss on updates",
      "Connected to Claude Desktop on Windows Store config path",
    ],
    color: "#00D4FF",
    icon: "✅",
    github: "https://github.com/xXDefcon-1Xx/task-manager-mcp",
  },
  {
    id: 2,
    title: "Weather MCP Server",
    subtitle: "Wrapping a live external API for AI agents",
    description:
      "An MCP server in Python that wraps the free Open-Meteo API so Claude can pull live weather, forecasts, and activity recommendations. Unlike a local database, this means handling a messy external service — network errors, missing data, and geocoding city names to coordinates.",
    tech: ["Python", "FastMCP", "Open-Meteo API", "requests"],
    tags: ["Public API", "Context-aware"],
    status: "Live",
    highlights: [
      "get_current_weather — live conditions by city name",
      "get_forecast — up to 7-day daily forecast",
      "check_activity_suitability — per-activity thresholds for go/no-go advice",
      "Full error handling: bad city names, timeouts & no network",
      "City geocoding + WMO weather-code mapping to readable conditions",
    ],
    color: "#A78BFA",
    icon: "🌤️",
    github: "https://github.com/xXDefcon-1Xx/weather-mcp",
  },
  {
    id: 3,
    title: "RAG Pipeline with Evals",
    subtitle: "Production-grade retrieval, measured properly",
    description:
      "A retrieval-augmented generation pipeline in Python with a real evaluation harness and telemetry. Moves beyond 'it feels like it works' to measured retrieval quality and answer accuracy — the production AI-engineering signal recruiters look for.",
    tech: ["Python", "ChromaDB", "sentence-transformers", "Eval harness"],
    tags: ["RAG", "Production"],
    status: "Live",
    highlights: [
      "Document ingestion + chunking with overlap + local embeddings",
      "Local ChromaDB vector store with similarity search",
      "Grounded answer generation with chunk citations",
      "Evaluation harness scoring retrieval & answer quality",
      "Telemetry logging latency, token cost & accuracy per query",
    ],
    color: "#34D399",
    icon: "🔍",
    github: "https://github.com/xXDefcon-1Xx/rag-pipeline-evals",
  },
  {
    id: 4,
    title: "Saint Laurent–Inspired AI Fashion Campaign",
    subtitle: "Generative video meets high fashion",
    description:
      "A cinematic AI-generated fashion campaign produced entirely with generative video tools. Shot direction, style prompting, and post-production all done with AI — demonstrating what's possible when creative direction meets the latest generative models.",
    tech: ["Kling", "Higgsfield", "Midjourney", "Claude"],
    tags: ["Creative", "Generative Video"],
    status: "Live",
    highlights: [
      "Full campaign concept developed and directed by Paul Watler II",
      "Cinematic lifestyle visuals and short-form content",
      "Brand-consistent aesthetic achieved entirely through AI prompting",
      "Produced under Watler Studios — generative video & digital fashion",
      "Demonstrates the creative + technical pipeline in one project",
    ],
    color: "#FB923C",
    icon: "🎬",
    github: "#",
  },
];

const skills = [
  { name: "MCP SDK", level: 90 },
  { name: "Python", level: 85 },
  { name: "LLM Integration", level: 88 },
  { name: "Generative Video (Kling, Higgsfield)", level: 92 },
  { name: "Midjourney / AI Image", level: 90 },
  { name: "Creative Direction", level: 88 },
  { name: "REST APIs", level: 85 },
  { name: "SQLite / SQL", level: 75 },
];

export default function MCPPortfolio() {
  const [active, setActive] = useState(null);
  const [tab, setTab] = useState("projects");
  const [loaded, setLoaded] = useState(false);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  return (
    <div style={{
      fontFamily: "'Courier New', monospace",
      background: "#0a0a0f",
      minHeight: "100vh",
      color: "#e2e8f0",
      padding: "0",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Grid background */}
      <div style={{
        position: "fixed",
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
        pointerEvents: "none",
        zIndex: 0,
      }} />

      {/* Glow orbs */}
      <div style={{
        position: "fixed", top: "-200px", right: "-100px",
        width: "600px", height: "600px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)",
        pointerEvents: "none", zIndex: 0,
      }} />
      <div style={{
        position: "fixed", bottom: "-200px", left: "-100px",
        width: "500px", height: "500px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(167,139,250,0.08) 0%, transparent 70%)",
        pointerEvents: "none", zIndex: 0,
      }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: "1100px", margin: "0 auto", padding: "40px 24px" }}>

        {/* Header */}
        <div style={{
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(-20px)",
          transition: "all 0.7s ease",
          marginBottom: "60px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
            <div style={{
              width: "10px", height: "10px", borderRadius: "50%",
              background: "#00D4FF",
              boxShadow: "0 0 12px #00D4FF",
              animation: "pulse 2s infinite",
            }} />
            <span style={{ color: "#00D4FF", fontSize: "12px", letterSpacing: "3px", textTransform: "uppercase" }}>
              AI Creative Director × AI Engineer · Open to Work
            </span>
          </div>

          <h1 style={{
            fontSize: "clamp(36px, 5vw, 64px)",
            fontWeight: "900",
            margin: "0 0 8px",
            lineHeight: 1.05,
            letterSpacing: "-2px",
            fontFamily: "'Courier New', monospace",
          }}>
            <span style={{ color: "#fff" }}>Creative vision.</span>
            <br />
            <span style={{
              background: "linear-gradient(90deg, #00D4FF, #A78BFA)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>Technical pipeline.</span>
          </h1>

          <p style={{ color: "#94a3b8", maxWidth: "560px", lineHeight: 1.7, marginTop: "16px", fontSize: "15px" }}>
            Founder of <strong style={{ color: "#e2e8f0" }}>Watler Studios</strong> — I direct generative video & digital fashion campaigns with Kling, Higgsfield & Midjourney,{" "}
            <em>and</em> I build the technical pipeline too:{" "}
            <strong style={{ color: "#e2e8f0" }}>MCP servers, RAG systems, and LLM integrations in Python</strong>.
          </p>

          <div style={{ display: "flex", gap: "16px", marginTop: "28px", flexWrap: "wrap" }}>
            {[
              { label: "GitHub →", url: "https://github.com/xXDefcon-1Xx" },
              { label: "LinkedIn →", url: "https://www.linkedin.com/in/paulwatlerii/" },
              { label: "Download Resume →", url: "https://xXDefcon-1Xx.github.io/portfolio/paul-watler-resume.pdf" },
            ].map(({ label, url }) => (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer" style={{
                padding: "10px 20px",
                borderRadius: "6px",
                border: label.includes("Resume") ? "1px solid #00D4FF" : "1px solid rgba(255,255,255,0.12)",
                background: label.includes("Resume") ? "rgba(0,212,255,0.08)" : "rgba(255,255,255,0.03)",
                color: label.includes("Resume") ? "#00D4FF" : "#94a3b8",
                cursor: "pointer",
                fontSize: "13px",
                letterSpacing: "0.5px",
                transition: "all 0.2s",
                textDecoration: "none",
              }}>
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* MCP Explainer banner */}
        <div style={{
          background: "rgba(0,212,255,0.05)",
          border: "1px solid rgba(0,212,255,0.2)",
          borderRadius: "12px",
          padding: "20px 28px",
          marginBottom: "52px",
          display: "flex",
          alignItems: "flex-start",
          gap: "20px",
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.8s ease 0.2s",
        }}>
          <div style={{ fontSize: "28px" }}>⚡</div>
          <div>
            <div style={{ fontSize: "12px", letterSpacing: "2px", color: "#00D4FF", marginBottom: "6px", textTransform: "uppercase" }}>
              What is MCP?
            </div>
            <p style={{ margin: 0, color: "#94a3b8", fontSize: "14px", lineHeight: 1.7 }}>
              <strong style={{ color: "#e2e8f0" }}>Model Context Protocol</strong> is Anthropic's open standard that lets LLMs connect to external tools, databases, and APIs through a unified interface —
              instead of each integration requiring custom code. Think of it as USB-C for AI.
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: "4px", marginBottom: "40px", borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: "0" }}>
          {["projects", "skills", "about"].map((t) => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: "10px 24px",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "13px",
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              color: tab === t ? "#00D4FF" : "#4a5568",
              borderBottom: tab === t ? "2px solid #00D4FF" : "2px solid transparent",
              marginBottom: "-1px",
              transition: "all 0.2s",
            }}>
              {t}
            </button>
          ))}
        </div>

        {/* Projects Tab */}
        {tab === "projects" && (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(480px, 1fr))",
            gap: "20px",
          }}>
            {projects.map((p, i) => (
              <div
                key={p.id}
                onClick={() => setActive(active === p.id ? null : p.id)}
                onMouseEnter={() => setHovered(p.id)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  background: hovered === p.id || active === p.id
                    ? `rgba(${p.color === "#00D4FF" ? "0,212,255" : p.color === "#A78BFA" ? "167,139,250" : p.color === "#34D399" ? "52,211,153" : "251,146,60"},0.06)`
                    : "rgba(255,255,255,0.02)",
                  border: active === p.id
                    ? `1px solid ${p.color}55`
                    : hovered === p.id
                      ? `1px solid ${p.color}33`
                      : "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "14px",
                  padding: "28px",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  opacity: loaded ? 1 : 0,
                  transform: loaded ? "translateY(0)" : "translateY(20px)",
                  transitionDelay: `${i * 0.1}s`,
                }}>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                    <div style={{
                      width: "44px", height: "44px", borderRadius: "10px",
                      background: `${p.color}15`,
                      border: `1px solid ${p.color}30`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "20px",
                    }}>
                      {p.icon}
                    </div>
                    <div>
                      <h3 style={{ margin: 0, fontSize: "17px", fontWeight: "700", color: "#f1f5f9", letterSpacing: "-0.3px" }}>{p.title}</h3>
                      <div style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}>{p.subtitle}</div>
                    </div>
                  </div>
                  <span style={{
                    fontSize: "11px", padding: "3px 10px", borderRadius: "20px",
                    background: p.status === "Live" ? "rgba(52,211,153,0.1)" : "rgba(251,146,60,0.1)",
                    color: p.status === "Live" ? "#34D399" : "#FB923C",
                    border: `1px solid ${p.status === "Live" ? "#34D39930" : "#FB923C30"}`,
                    letterSpacing: "0.5px",
                  }}>
                    {p.status === "Live" ? "● " : "◐ "}{p.status}
                  </span>
                </div>

                <p style={{ margin: "0 0 16px", color: "#94a3b8", fontSize: "14px", lineHeight: 1.7 }}>
                  {p.description}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "16px" }}>
                  {p.tech.map((t) => (
                    <span key={t} style={{
                      fontSize: "11px", padding: "3px 10px", borderRadius: "4px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "#94a3b8",
                    }}>{t}</span>
                  ))}
                </div>

                {active === p.id && (
                  <div style={{
                    marginTop: "20px",
                    paddingTop: "20px",
                    borderTop: `1px solid ${p.color}20`,
                    animation: "fadeIn 0.3s ease",
                  }}>
                    <div style={{ fontSize: "11px", letterSpacing: "2px", color: p.color, marginBottom: "12px", textTransform: "uppercase" }}>
                      Key Features
                    </div>
                    {p.highlights.map((h) => (
                      <div key={h} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                        <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: p.color, flexShrink: 0 }} />
                        <span style={{ color: "#cbd5e1", fontSize: "13px" }}>{h}</span>
                      </div>
                    ))}
                    {p.github !== "#" && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          display: "inline-block",
                          marginTop: "16px",
                          padding: "9px 20px",
                          background: `${p.color}15`,
                          border: `1px solid ${p.color}40`,
                          borderRadius: "6px",
                          color: p.color,
                          cursor: "pointer",
                          fontSize: "12px",
                          letterSpacing: "1px",
                          textDecoration: "none",
                        }}>
                        View on GitHub →
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Skills Tab */}
        {tab === "skills" && (
          <div style={{ maxWidth: "600px" }}>
            <div style={{ marginBottom: "40px" }}>
              <div style={{ fontSize: "12px", color: "#00D4FF", letterSpacing: "3px", marginBottom: "20px", textTransform: "uppercase" }}>
                Technical &amp; Creative Proficiency
              </div>
              {skills.map((s, i) => (
                <div key={s.name} style={{ marginBottom: "20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <span style={{ fontSize: "14px", color: "#e2e8f0" }}>{s.name}</span>
                    <span style={{ fontSize: "12px", color: "#64748b" }}>{s.level}%</span>
                  </div>
                  <div style={{ height: "4px", background: "rgba(255,255,255,0.06)", borderRadius: "2px", overflow: "hidden" }}>
                    <div style={{
                      height: "100%",
                      width: loaded ? `${s.level}%` : "0%",
                      background: `linear-gradient(90deg, #00D4FF, #A78BFA)`,
                      borderRadius: "2px",
                      transition: `width 1s ease ${i * 0.1 + 0.3}s`,
                    }} />
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "12px",
              padding: "24px",
            }}>
              <div style={{ fontSize: "12px", color: "#A78BFA", letterSpacing: "3px", marginBottom: "16px", textTransform: "uppercase" }}>
                The Stack I Use
              </div>
              {[
                { icon: "🎬", label: "Kling · Higgsfield · Midjourney", desc: "Generative video & AI image direction at Watler Studios" },
                { icon: "🐍", label: "Python / TypeScript", desc: "Primary MCP server & pipeline languages" },
                { icon: "🔌", label: "Anthropic MCP SDK", desc: "Open-source, tool & resource definitions" },
                { icon: "🖥️", label: "Claude Desktop + Cursor", desc: "Local testing & agentic iteration" },
                { icon: "🗄️", label: "SQLite + REST APIs", desc: "Data sources exposed via MCP" },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", gap: "14px", alignItems: "flex-start", marginBottom: "16px" }}>
                  <span style={{ fontSize: "20px" }}>{item.icon}</span>
                  <div>
                    <div style={{ fontSize: "14px", color: "#f1f5f9", fontWeight: "600" }}>{item.label}</div>
                    <div style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* About Tab */}
        {tab === "about" && (
          <div style={{ maxWidth: "640px" }}>
            <div style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "14px",
              padding: "36px",
            }}>
              <div style={{
                width: "64px", height: "64px", borderRadius: "50%",
                background: "linear-gradient(135deg, #00D4FF, #A78BFA)",
                marginBottom: "20px",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "28px",
              }}>
                🎬
              </div>
              <h2 style={{ margin: "0 0 4px", fontSize: "24px", fontWeight: "800", letterSpacing: "-0.5px" }}>
                Paul Watler II
              </h2>
              <div style={{ fontSize: "13px", color: "#00D4FF", marginBottom: "20px", letterSpacing: "0.5px" }}>
                AI Creative Director × AI Engineer · Founder, Watler Studios · Washington DC-Baltimore Area
              </div>
              <p style={{ color: "#94a3b8", lineHeight: 1.8, marginBottom: "20px" }}>
                I'm a <strong style={{ color: "#e2e8f0" }}>dual-track AI practitioner</strong> — I've spent 3+ years as an
                AI Creative Director at <strong style={{ color: "#e2e8f0" }}>Watler Studios</strong>, directing
                generative video campaigns and digital fashion content with Kling, Higgsfield, and Midjourney.
                And I build the technical pipeline too.
              </p>
              <p style={{ color: "#94a3b8", lineHeight: 1.8, marginBottom: "28px" }}>
                On the engineering side, I build <strong style={{ color: "#e2e8f0" }}>MCP servers</strong> that connect LLMs to real-world tools and data,
                RAG pipelines with production-grade evals, and agentic systems in Python.
                The creative eye and the technical depth are the same person — that's the edge.
              </p>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                {[
                  { label: "Years at Watler Studios", value: "3+" },
                  { label: "Projects Shipped", value: "4" },
                  { label: "MCP Tools Built", value: "10+" },
                  { label: "Status", value: "Open" },
                ].map((stat) => (
                  <div key={stat.label} style={{
                    padding: "16px 20px",
                    background: "rgba(0,212,255,0.05)",
                    border: "1px solid rgba(0,212,255,0.15)",
                    borderRadius: "10px",
                    textAlign: "center",
                    flex: "1 1 auto",
                  }}>
                    <div style={{ fontSize: "26px", fontWeight: "900", color: "#00D4FF", letterSpacing: "-1px" }}>{stat.value}</div>
                    <div style={{ fontSize: "11px", color: "#64748b", marginTop: "4px", letterSpacing: "1px", textTransform: "uppercase" }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div style={{
          marginTop: "80px", paddingTop: "24px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          flexWrap: "wrap", gap: "12px",
          color: "#334155", fontSize: "12px", letterSpacing: "1px",
        }}>
          <span>WATLER STUDIOS · MCP · CLAUDE · OPEN SOURCE</span>
          <span>© 2026</span>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
