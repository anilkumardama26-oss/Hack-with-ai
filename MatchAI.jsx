import React, { useState } from "react";

/* ─────────────────────────────────────────────
   GLOBAL STYLE INJECTION
───────────────────────────────────────────── */
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:wght@300;400;500&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: #05080f;
      --surface: #0d1220;
      --surface2: #141a2e;
      --border: rgba(99,179,237,0.12);
      --accent: #3b82f6;
      --accent2: #06b6d4;
      --accent3: #8b5cf6;
      --green: #10b981;
      --yellow: #f59e0b;
      --red: #ef4444;
      --text: #e2e8f0;
      --muted: #64748b;
    }

    html { scroll-behavior: smooth; }

    body {
      background: var(--bg);
      color: var(--text);
      font-family: 'DM Sans', sans-serif;
      font-weight: 400;
      min-height: 100vh;
      -webkit-font-smoothing: antialiased;
    }

    h1, h2, h3, h4, h5, .syne { font-family: 'Syne', sans-serif; }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: var(--surface); }
    ::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 4px; }

    /* Progress bar animation */
    @keyframes fillBar {
      from { width: 0%; }
      to { width: var(--target-width); }
    }

    @keyframes pulse-ring {
      0% { transform: scale(0.95); opacity: 1; }
      50% { transform: scale(1.05); opacity: 0.7; }
      100% { transform: scale(0.95); opacity: 1; }
    }

    @keyframes float-orb {
      0%, 100% { transform: translateY(0px) scale(1); }
      50% { transform: translateY(-30px) scale(1.05); }
    }

    @keyframes fade-in-up {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes slide-in-right {
      from { opacity: 0; transform: translateX(30px); }
      to { opacity: 1; transform: translateX(0); }
    }

    @keyframes slide-in-left {
      from { opacity: 0; transform: translateX(-30px); }
      to { opacity: 1; transform: translateX(0); }
    }

    @keyframes scale-in {
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }

    @keyframes bounce-in {
      0% { opacity: 0; transform: scale(0.9) translateY(20px); }
      50% { transform: scale(1.02); }
      100% { opacity: 1; transform: scale(1) translateY(0); }
    }

    @keyframes glow-pulse {
      0%, 100% { box-shadow: 0 0 8px rgba(59, 130, 246, 0.3); }
      50% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.6); }
    }

    @keyframes slide-up {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes blur-in {
      from { opacity: 0; filter: blur(10px); }
      to { opacity: 1; filter: blur(0); }
    }

    @keyframes rotate-in {
      from { opacity: 0; transform: rotate(-5deg) scale(0.95); }
      to { opacity: 1; transform: rotate(0) scale(1); }
    }

    @keyframes ripple {
      0% { transform: scale(0); opacity: 1; }
      100% { transform: scale(4); opacity: 0; }
    }

    @keyframes stagger-in {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .fade-in-up { animation: fade-in-up 0.7s ease forwards; }
    .slide-in-right { animation: slide-in-right 0.55s cubic-bezier(.22, .68, 0, 1.2) forwards; }
    .slide-in-left { animation: slide-in-left 0.55s cubic-bezier(.22, .68, 0, 1.2) forwards; }
    .scale-in { animation: scale-in 0.5s ease forwards; }
    .bounce-in { animation: bounce-in 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
    .glow-pulse { animation: glow-pulse 2s ease-in-out infinite; }
    .slide-up { animation: slide-up 0.5s ease forwards; }
    .blur-in { animation: blur-in 0.7s ease forwards; }
    .rotate-in { animation: rotate-in 0.6s ease forwards; }

    .card-hover {
      transition: transform 0.3s cubic-bezier(0.08, 0.82, 0.17, 1), border-color 0.3s ease, box-shadow 0.3s ease;
    }
    .card-hover:hover {
      transform: translateY(-3px);
      border-color: var(--accent) !important;
      box-shadow: 0 12px 48px rgba(59,130,246,0.22);
    }

    .btn-primary {
      background: var(--accent);
      color: #fff;
      border: none;
      padding: 12px 28px;
      border-radius: 10px;
      font-family: 'DM Sans', sans-serif;
      font-weight: 500;
      font-size: 15px;
      cursor: pointer;
      transition: opacity 0.2s, transform 0.2s, box-shadow 0.2s;
      position: relative;
      overflow: hidden;
    }
    .btn-primary::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: 0;
      height: 0;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.4);
      transform: translate(-50%, -50%);
      pointer-events: none;
    }
    .btn-primary:active::before { animation: ripple 0.6s ease-out; }
    .btn-primary:hover { opacity: 0.88; transform: translateY(-2px); box-shadow: 0 6px 28px rgba(59,130,246,0.45); }

    .btn-outline {
      background: transparent;
      color: var(--text);
      border: 1.5px solid var(--border);
      padding: 11px 28px;
      border-radius: 10px;
      font-family: 'DM Sans', sans-serif;
      font-weight: 500;
      font-size: 15px;
      cursor: pointer;
      transition: border-color 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.2s, transform 0.2s;
    }
    .btn-outline:hover { border-color: var(--accent); background: rgba(59,130,246,0.08); transform: translateY(-1px); }

    .skill-tag {
      background: rgba(59,130,246,0.12);
      color: var(--accent2);
      border: 1px solid rgba(59,130,246,0.2);
      padding: 3px 10px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 500;
      white-space: nowrap;
      transition: all 0.25s cubic-bezier(0.08, 0.82, 0.17, 1);
      animation: stagger-in 0.4s ease forwards;
    }
    .skill-tag:hover {
      background: rgba(59,130,246,0.25);
      border-color: rgba(59,130,246,0.4);
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(59,130,246,0.2);
    }

    .skill-tag-purple {
      background: rgba(139,92,246,0.12);
      color: #a78bfa;
      border: 1px solid rgba(139,92,246,0.2);
      padding: 3px 10px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 500;
      white-space: nowrap;
      transition: all 0.25s cubic-bezier(0.08, 0.82, 0.17, 1);
      animation: stagger-in 0.4s ease forwards;
    }
    .skill-tag-purple:hover {
      background: rgba(139,92,246,0.25);
      border-color: rgba(139,92,246,0.4);
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(139,92,246,0.2);
    }

    .info-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 0;
      border-bottom: 1px solid var(--border);
    }
    .info-row:last-child { border-bottom: none; }

    .dot {
      width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0;
    }

    /* Table */
    table { border-collapse: collapse; width: 100%; }
    th {
      text-align: left;
      padding: 12px 16px;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--muted);
      font-family: 'DM Sans', sans-serif;
      font-weight: 500;
      border-bottom: 1px solid var(--border);
    }
    td {
      padding: 14px 16px;
      font-size: 14px;
      border-bottom: 1px solid rgba(99,179,237,0.06);
    }
    tr {
      transition: background 0.2s ease;
    }
    tr:hover td { background: rgba(59,130,246,0.04); }
    tr:last-child td { border-bottom: none; }

    /* Input and form elements */
    input, textarea, select {
      transition: border-color 0.25s, box-shadow 0.25s, background 0.25s;
    }
    input:focus, textarea:focus, select:focus {
      outline: none;
      border-color: var(--accent) !important;
      box-shadow: 0 0 0 3px rgba(59,130,246,0.1) !important;
    }

    /* Responsive */
    @media (max-width: 700px) {
      .grid-2 { grid-template-columns: 1fr !important; }
      .features-grid { grid-template-columns: 1fr 1fr !important; }
      .stats-bar { flex-direction: column; gap: 16px !important; }
      .hero-h1 { font-size: 42px !important; }
      .nav-inner { padding: 0 16px !important; }
      .page-wrap { padding: 20px 16px !important; }
      .table-wrap { overflow-x: auto; }
    }

    @media (max-width: 500px) {
      .features-grid { grid-template-columns: 1fr !important; }
    }
  `}</style>
);

/* ─────────────────────────────────────────────
   SHARED COMPONENTS
───────────────────────────────────────────── */

/** Score Badge */
const ScoreBadge = ({ score }) => {
  const color = score >= 90 ? "var(--green)" : score >= 75 ? "var(--yellow)" : "var(--red)";
  return (
    <span style={{
      background: `${color}20`,
      color,
      border: `1px solid ${color}40`,
      padding: "3px 10px",
      borderRadius: 20,
      fontSize: 12,
      fontWeight: 700,
      fontFamily: "'Syne', sans-serif",
      whiteSpace: "nowrap",
    }}>
      ⚡ {score}% match
    </span>
  );
};

/** Mini Bar Chart */
const MiniChart = ({ vals, color = "var(--accent)" }) => {
  const max = Math.max(...vals);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 64 }}>
      {vals.map((v, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            background: color,
            height: `${(v / max) * 100}%`,
            borderRadius: "3px 3px 0 0",
            opacity: 0.8,
            transition: "opacity 0.2s",
            cursor: "default",
            minWidth: 0,
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = "1")}
          onMouseLeave={e => (e.currentTarget.style.opacity = "0.8")}
          title={`${v}`}
        />
      ))}
    </div>
  );
};

/** Progress Bar */
const ProgBar = ({ label, val, color = "var(--accent)" }) => (
  <div style={{ marginBottom: 14 }}>
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
      <span style={{ fontSize: 13, color: "var(--text)", fontWeight: 500 }}>{label}</span>
      <span style={{ fontSize: 13, color, fontWeight: 700, fontFamily: "'Syne', sans-serif" }}>{val}%</span>
    </div>
    <div style={{ height: 6, background: "rgba(99,179,237,0.1)", borderRadius: 4, overflow: "hidden" }}>
      <div style={{
        height: "100%",
        width: `${val}%`,
        background: color,
        borderRadius: 4,
        transition: "width 1s ease",
        boxShadow: `0 0 8px ${color}60`,
      }} />
    </div>
  </div>
);

/** Info Row */
const InfoRow = ({ dotColor, label, value }) => (
  <div className="info-row">
    <span className="dot" style={{ background: dotColor }} />
    <span style={{ fontSize: 13, color: "var(--muted)", flex: 1 }}>{label}</span>
    <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text)" }}>{value}</span>
  </div>
);

/** Metric Card */
const MetricCard = ({ label, value, color = "var(--accent)", change }) => (
  <div className="card-hover" style={{
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: 16,
    padding: "20px 24px",
  }}>
    <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 500 }}>{label}</div>
    <div style={{ fontSize: 32, fontWeight: 800, color, fontFamily: "'Syne', sans-serif", lineHeight: 1 }}>{value}</div>
    {change && <div style={{ fontSize: 12, color: "var(--green)", marginTop: 8 }}>{change}</div>}
  </div>
);

/** Card wrapper */
const Card = ({ children, style = {} }) => (
  <div style={{
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: 16,
    padding: "24px",
    ...style,
  }}>
    {children}
  </div>
);

const CardTitle = ({ children }) => (
  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, marginBottom: 18, color: "var(--text)" }}>
    {children}
  </div>
);

/* ─────────────────────────────────────────────
   NAV
───────────────────────────────────────────── */
const NAV_TABS = ["Home", "Jobseeker", "Employer", "Rankings"];

const Nav = ({ page, setPage }) => (
  <nav style={{
    position: "sticky",
    top: 0,
    zIndex: 100,
    background: "rgba(5,8,15,0.85)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    borderBottom: "1px solid var(--border)",
  }}>
    <div className="nav-inner" style={{
      maxWidth: 1300,
      margin: "0 auto",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 40px",
      height: 60,
    }}>
      {/* Logo */}
      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, userSelect: "none", cursor: "pointer" }}
        onClick={() => setPage("Home")}>
        <span style={{ color: "var(--text)" }}>Match</span>
        <span style={{ color: "var(--accent)" }}>AI</span>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 6 }}>
        {NAV_TABS.map(tab => {
          const active = page === tab;
          return (
            <button
              key={tab}
              onClick={() => setPage(tab)}
              style={{
                background: active ? "var(--accent)" : "transparent",
                color: active ? "#fff" : "var(--muted)",
                border: "none",
                padding: "7px 18px",
                borderRadius: 8,
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 500,
                fontSize: 14,
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.background = "var(--surface2)"; e.currentTarget.style.color = "var(--text)"; }}
              onMouseLeave={e => { if (!active) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--muted)"; } }}
            >
              {tab}
            </button>
          );
        })}
      </div>
    </div>
  </nav>
);

/* ─────────────────────────────────────────────
   PAGE 1 — HOME
───────────────────────────────────────────── */
const HomePage = ({ setPage }) => {
  const features = [
    { icon: "🎯", title: "Skill-Based Matching", desc: "Match candidates by verified technical and soft skills with precision vector embeddings.", iconBg: "rgba(59,130,246,0.2)", iconColor: "#3b82f6" },
    { icon: "📍", title: "Location-Aware Recs", desc: "Factor commute times, remote preferences, and relocation flexibility into every match.", iconBg: "rgba(16,185,129,0.2)", iconColor: "#10b981" },
    { icon: "💰", title: "Salary Compatibility", desc: "Align salary expectations with market benchmarks to reduce negotiation friction.", iconBg: "rgba(245,158,11,0.2)", iconColor: "#f59e0b" },
    { icon: "🏅", title: "AI Candidate Ranking", desc: "Neural ranking models score candidates holistically, not just on keyword matches.", iconBg: "rgba(139,92,246,0.2)", iconColor: "#8b5cf6" },
    { icon: "🔬", title: "Experience Filtering", desc: "Granular experience parsing beyond years — project complexity, leadership, and impact.", iconBg: "rgba(239,68,68,0.2)", iconColor: "#ef4444" },
    { icon: "📊", title: "Performance Analytics", desc: "Real-time dashboards tracking match quality, pipeline velocity, and hiring outcomes.", iconBg: "rgba(6,182,212,0.2)", iconColor: "#06b6d4" },
  ];

  const stats = [
    { num: "50K+", label: "Active Jobseekers" },
    { num: "12K+", label: "Open Positions" },
    { num: "94%", label: "Match Accuracy" },
    { num: "3.2×", label: "Faster Hiring" },
  ];

  return (
    <div>
      {/* Hero */}
      <section style={{
        minHeight: "88vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
        padding: "60px 24px",
      }}>
        {/* Orbs */}
        <div style={{
          position: "absolute", top: "10%", left: "20%",
          width: 600, height: 600,
          background: "radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)",
          borderRadius: "50%",
          animation: "float-orb 8s ease-in-out infinite",
          pointerEvents: "none",
          zIndex: 0,
        }} />
        <div style={{
          position: "absolute", top: "20%", right: "10%",
          width: 500, height: 500,
          background: "radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)",
          borderRadius: "50%",
          animation: "float-orb 10s ease-in-out infinite 2s",
          pointerEvents: "none",
          zIndex: 0,
        }} />

        <div style={{ position: "relative", zIndex: 1 }}>
          {/* Badge */}
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(6,182,212,0.08)",
            border: "1px solid rgba(6,182,212,0.3)",
            borderRadius: 30,
            padding: "6px 16px",
            marginBottom: 32,
            fontSize: 13,
            color: "var(--accent2)",
            fontWeight: 500,
            animation: "pulse-ring 3s ease-in-out infinite",
          }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent2)", display: "inline-block" }} />
            AI-Powered · Real-Time Matching
          </div>

          {/* H1 */}
          <h1 className="hero-h1" style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 78,
            letterSpacing: "-2px",
            lineHeight: 1.08,
            maxWidth: 800,
            marginBottom: 24,
          }}>
            Connect talent with{" "}
            <span style={{
              background: "linear-gradient(135deg, var(--accent), var(--accent2), var(--accent3))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              opportunity
            </span>{" "}
            — intelligently
          </h1>

          <p style={{
            color: "var(--muted)",
            fontSize: 18,
            maxWidth: 560,
            lineHeight: 1.7,
            margin: "0 auto 40px",
          }}>
            MatchAI uses deep learning and contextual signals to bring together the right candidates and the right jobs — with unmatched precision.
          </p>

          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-primary" style={{ fontSize: 16, padding: "14px 34px" }} onClick={() => setPage("Jobseeker")}>
              Find Jobs →
            </button>
            <button className="btn-outline" style={{ fontSize: 16, padding: "14px 34px" }} onClick={() => setPage("Employer")}>
              Hire Talent
            </button>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div style={{
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        background: "var(--surface)",
        padding: "28px 40px",
      }}>
        <div style={{
          maxWidth: 1300,
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-around",
          flexWrap: "wrap",
          gap: 24,
        }} className="stats-bar">
          {stats.map((s, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: 34,
                color: "var(--accent)",
                lineHeight: 1,
              }}>{s.num}</div>
              <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 6 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div style={{ maxWidth: 1300, margin: "0 auto", padding: "80px 40px" }}>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 36, textAlign: "center", marginBottom: 12 }}>
          Everything you need to match smarter
        </h2>
        <p style={{ color: "var(--muted)", textAlign: "center", marginBottom: 48, fontSize: 16 }}>
          Purpose-built intelligence for modern hiring workflows
        </p>
        <div className="features-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 20,
        }}>
          {features.map((f, i) => (
            <div
              key={i}
              className="card-hover"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 16,
                padding: "28px",
                cursor: "default",
              }}
            >
              <div style={{
                width: 48, height: 48,
                background: f.iconBg,
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                marginBottom: 16,
              }}>
                {f.icon}
              </div>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 17, marginBottom: 10 }}>{f.title}</h3>
              <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.65 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   PAGE 2 — JOBSEEKER DASHBOARD
───────────────────────────────────────────── */
const JobseekerPage = () => {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Remote", "Full-time", "Contract"];

  const jobs = [
    { emoji: "🧠", emojiColor: "rgba(59,130,246,0.2)", title: "Senior ML Engineer", company: "DeepMind", loc: "London", salary: "£120k–£160k", skills: ["PyTorch", "Transformers", "MLOps"], score: 96 },
    { emoji: "💳", emojiColor: "rgba(16,185,129,0.2)", title: "Data Scientist", company: "Stripe", loc: "Remote", salary: "$110k–$140k", skills: ["Python", "SQL", "Statistics"], score: 89 },
    { emoji: "🏠", emojiColor: "rgba(245,158,11,0.2)", title: "ML Platform Engineer", company: "Airbnb", loc: "San Francisco", salary: "$130k–$170k", skills: ["Kubeflow", "Spark", "Python"], score: 82 },
    { emoji: "🎬", emojiColor: "rgba(239,68,68,0.2)", title: "Recommendation Systems Lead", company: "Netflix", loc: "Los Gatos", salary: "$150k–$200k", skills: ["RecSys", "A/B Testing", "Scala"], score: 78 },
    { emoji: "🤖", emojiColor: "rgba(139,92,246,0.2)", title: "NLP Research Scientist", company: "Cohere", loc: "Toronto / Remote", salary: "$115k–$145k", skills: ["NLP", "Transformers", "Research"], score: 74 },
  ];

  const skills = [
    { label: "Machine Learning", val: 95, color: "var(--accent)" },
    { label: "Python / Data Engineering", val: 88, color: "var(--accent2)" },
    { label: "Recommendation Systems", val: 82, color: "var(--accent3)" },
    { label: "SQL & Data Analysis", val: 76, color: "var(--green)" },
    { label: "MLOps / Deployment", val: 70, color: "var(--yellow)" },
  ];

  const chartData = [22, 35, 28, 45, 38, 52, 61];

  const filteredJobs = filter === "All" ? jobs
    : filter === "Remote" ? jobs.filter(j => j.loc.toLowerCase().includes("remote"))
    : filter === "Full-time" ? jobs
    : jobs.filter(j => j.salary.includes("k"));

  return (
    <div className="page-wrap" style={{ maxWidth: 1300, margin: "0 auto", padding: "36px 40px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 32 }}>
        <div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 28, marginBottom: 6 }}>Your Job Matches</h1>
          <p style={{ color: "var(--muted)", fontSize: 14 }}>AI-ranked for <span style={{ color: "var(--accent2)", fontWeight: 500 }}>Aisha Patel</span> · ML Engineer · Mumbai</p>
        </div>
        <button className="btn-outline">Update Profile</button>
      </div>

      {/* Metrics */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 28 }}>
        <MetricCard label="Top Match Score" value="96%" color="var(--accent)" change="↑ +4% this week" />
        <MetricCard label="Matched Jobs" value="5" color="var(--text)" change="↑ +2 this week" />
        <MetricCard label="Applications Sent" value="2" color="var(--green)" change="↑ +1 this week" />
      </div>

      {/* 2-col grid */}
      <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 28 }}>
        {/* Skills */}
        <Card>
          <CardTitle>Your Skills Profile</CardTitle>
          {skills.map((s, i) => <ProgBar key={i} label={s.label} val={s.val} color={s.color} />)}
        </Card>

        {/* Activity chart */}
        <Card>
          <CardTitle>Match Activity (Last 7 Days)</CardTitle>
          <MiniChart vals={chartData} />
          <div style={{ marginTop: 20 }}>
            <InfoRow dotColor="var(--accent)" label="New matches this week" value="12" />
            <InfoRow dotColor="var(--accent2)" label="Profile views" value="38" />
            <InfoRow dotColor="var(--green)" label="Score update" value="+4%" />
          </div>
        </Card>
      </div>

      {/* Filter bar */}
      <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 20, flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Search jobs, companies..."
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            padding: "9px 14px",
            color: "var(--text)",
            fontSize: 14,
            outline: "none",
            width: 220,
          }}
        />
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              background: filter === f ? "var(--accent)" : "var(--surface)",
              color: filter === f ? "#fff" : "var(--muted)",
              border: `1px solid ${filter === f ? "var(--accent)" : "var(--border)"}`,
              padding: "8px 16px",
              borderRadius: 8,
              fontSize: 13,
              cursor: "pointer",
              fontWeight: 500,
              transition: "all 0.2s",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Job cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {filteredJobs.map((job, i) => (
          <div
            key={i}
            className="card-hover"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 16,
              padding: "20px 24px",
              display: "flex",
              alignItems: "center",
              gap: 18,
              flexWrap: "wrap",
            }}
          >
            {/* Logo */}
            <div style={{
              width: 52, height: 52,
              background: job.emojiColor,
              borderRadius: 12,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 24, flexShrink: 0,
            }}>
              {job.emoji}
            </div>

            {/* Info */}
            <div style={{ flex: 1, minWidth: 180 }}>
              <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 4 }}>{job.title}</div>
              <div style={{ color: "var(--muted)", fontSize: 13 }}>{job.company} · {job.loc} · {job.salary}</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>
                {job.skills.map((s, si) => <span key={si} className="skill-tag">{s}</span>)}
              </div>
            </div>

            {/* Score + actions */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
              <ScoreBadge score={job.score} />
              <button className="btn-primary" style={{ padding: "8px 20px", fontSize: 13 }}>Apply</button>
              <button className="btn-outline" style={{ padding: "7px 14px", fontSize: 16 }}>☆</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   PAGE 3 — EMPLOYER DASHBOARD
───────────────────────────────────────────── */
const EmployerPage = () => {
  const candidates = [
    { initials: "AP", avatarColor: "#3b82f6", name: "Aisha Patel", role: "ML Engineer", exp: "5 yrs", loc: "Mumbai", score: 94, salary: "$120k", skills: ["PyTorch", "Python", "MLOps", "SQL"], bars: [94, 90, 88, 92] },
    { initials: "CR", avatarColor: "#10b981", name: "Carlos Rivera", role: "Data Scientist", exp: "4 yrs", loc: "Remote", score: 88, salary: "$105k", skills: ["Python", "SQL", "Statistics", "R"], bars: [88, 85, 100, 90] },
    { initials: "YT", avatarColor: "#8b5cf6", name: "Yuki Tanaka", role: "RecSys Engineer", exp: "6 yrs", loc: "Tokyo", score: 85, salary: "$130k", skills: ["RecSys", "Scala", "Spark", "A/B Tests"], bars: [87, 93, 72, 85] },
    { initials: "SO", avatarColor: "#f59e0b", name: "Sara Okonkwo", role: "AI Researcher", exp: "3 yrs", loc: "London", score: 80, salary: "$95k", skills: ["NLP", "Research", "Python", "LaTeX"], bars: [80, 78, 85, 88] },
    { initials: "DV", avatarColor: "#06b6d4", name: "Dmitri Volkov", role: "Platform Engineer", exp: "7 yrs", loc: "Berlin", score: 76, salary: "$140k", skills: ["Kubeflow", "Kubernetes", "Python", "Go"], bars: [83, 96, 78, 78] },
  ];

  const [selected, setSelected] = useState(0);
  const c = candidates[selected];
  const barLabels = ["Skill Match", "Experience Fit", "Location Score", "Salary Alignment"];
  const barColors = ["var(--accent)", "var(--green)", "var(--accent2)", "var(--yellow)"];

  return (
    <div className="page-wrap" style={{ maxWidth: 1300, margin: "0 auto", padding: "36px 40px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 32 }}>
        <div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 28, marginBottom: 6 }}>Candidate Intelligence</h1>
          <p style={{ color: "var(--muted)", fontSize: 14 }}><span style={{ color: "var(--accent2)", fontWeight: 500 }}>DeepMind</span> · Senior ML Engineer</p>
        </div>
        <button className="btn-primary">+ Post New Job</button>
      </div>

      {/* Metrics */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 28 }}>
        <MetricCard label="AI-Screened Applicants" value="1,248" color="var(--accent)" change="↑ +86 today" />
        <MetricCard label="Top-Ranked Candidates" value="24" color="var(--green)" change="↑ +3 this week" />
        <MetricCard label="Active Positions" value="4" color="var(--yellow)" change="2 closing soon" />
      </div>

      {/* 2-col */}
      <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Candidate list */}
        <Card>
          <CardTitle>AI-Ranked Candidates</CardTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {candidates.map((cand, i) => (
              <div
                key={i}
                onClick={() => setSelected(i)}
                style={{
                  background: "var(--surface2)",
                  border: `1px solid ${selected === i ? "var(--accent3)" : "var(--border)"}`,
                  borderRadius: 12,
                  padding: "14px 16px",
                  cursor: "pointer",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  boxShadow: selected === i ? "0 0 0 1px var(--accent3)" : "none",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  flexWrap: "wrap",
                }}
              >
                {/* Avatar */}
                <div style={{
                  width: 40, height: 40, borderRadius: "50%",
                  background: cand.avatarColor,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontWeight: 700, fontSize: 13, color: "#fff", flexShrink: 0,
                  fontFamily: "'Syne', sans-serif",
                }}>
                  {cand.initials}
                </div>
                {/* Info */}
                <div style={{ flex: 1, minWidth: 100 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{cand.name}</div>
                  <div style={{ color: "var(--muted)", fontSize: 12 }}>{cand.role} · {cand.exp} · {cand.loc}</div>
                  <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginTop: 6 }}>
                    {cand.skills.slice(0, 3).map((s, si) => <span key={si} className="skill-tag-purple" style={{ fontSize: 11 }}>{s}</span>)}
                  </div>
                </div>
                {/* Score + salary */}
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <ScoreBadge score={cand.score} />
                  <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 5 }}>{cand.salary}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Breakdown */}
          <Card>
            <CardTitle>Candidate Breakdown</CardTitle>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
              <div style={{
                width: 48, height: 48, borderRadius: "50%",
                background: c.avatarColor,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 700, fontSize: 16, color: "#fff",
                fontFamily: "'Syne', sans-serif",
              }}>
                {c.initials}
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{c.name}</div>
                <div style={{ color: "var(--muted)", fontSize: 13 }}>{c.role} · {c.exp} · {c.loc}</div>
              </div>
              <div style={{ marginLeft: "auto" }}>
                <ScoreBadge score={c.score} />
              </div>
            </div>

            {barLabels.map((lbl, bi) => (
              <ProgBar key={bi} label={lbl} val={c.bars[bi]} color={barColors[bi]} />
            ))}

            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.08em" }}>Skills</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {c.skills.map((s, si) => <span key={si} className="skill-tag-purple">{s}</span>)}
              </div>
            </div>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 4 }}>
              <button className="btn-primary" style={{ padding: "8px 18px", fontSize: 13 }}>Shortlist</button>
              <button className="btn-outline" style={{ padding: "7px 16px", fontSize: 13 }}>Message</button>
              <button className="btn-outline" style={{ padding: "7px 16px", fontSize: 13 }}>Skip</button>
            </div>
          </Card>

          {/* Pipeline */}
          <Card>
            <CardTitle>Hiring Pipeline</CardTitle>
            <InfoRow dotColor="var(--muted)" label="Screened by AI" value="1,248" />
            <InfoRow dotColor="var(--accent)" label="Top Ranked" value="24" />
            <InfoRow dotColor="var(--yellow)" label="Shortlisted" value="7" />
            <InfoRow dotColor="var(--green)" label="Interviews Scheduled" value="3" />
          </Card>
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   PAGE 4 — RANKINGS DASHBOARD
───────────────────────────────────────────── */
const RankingsPage = () => {
  const chartData = [420, 380, 510, 490, 620, 580, 710];

  const algoPerf = [
    { label: "Skill Vector Matching", val: 97, color: "var(--accent)" },
    { label: "Experience Classifier", val: 91, color: "var(--green)" },
    { label: "Location Scoring", val: 88, color: "var(--accent2)" },
    { label: "Salary Compatibility", val: 85, color: "var(--yellow)" },
    { label: "Overall Precision (F1)", val: 94, color: "var(--accent3)" },
  ];

  const rankMedals = ["🥇", "🥈", "🥉"];

  const rankings = [
    { name: "Aisha Patel", pos: "Senior ML Engineer @ DeepMind", skill: 98, exp: 95, loc: 88, salary: 92, overall: 96 },
    { name: "Carlos Rivera", pos: "Data Scientist @ Stripe", skill: 91, exp: 88, loc: 100, salary: 90, overall: 89 },
    { name: "Yuki Tanaka", pos: "RecSys Lead @ Netflix", skill: 87, exp: 93, loc: 72, salary: 85, overall: 85 },
    { name: "Dmitri Volkov", pos: "ML Platform @ Airbnb", skill: 83, exp: 96, loc: 78, salary: 78, overall: 82 },
    { name: "Sara Okonkwo", pos: "NLP Scientist @ Cohere", skill: 88, exp: 78, loc: 85, salary: 88, overall: 79 },
  ];

  const overallColor = (s) => s >= 90 ? "var(--green)" : s >= 80 ? "var(--accent)" : "var(--yellow)";

  return (
    <div className="page-wrap" style={{ maxWidth: 1300, margin: "0 auto", padding: "36px 40px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 32 }}>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 28 }}>Match Ranking Dashboard</h1>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn-outline" style={{ padding: "8px 18px", fontSize: 13 }}>Export CSV</button>
          <button className="btn-primary" style={{ padding: "8px 18px", fontSize: 13 }}>↻ Refresh Rankings</button>
        </div>
      </div>

      {/* Metrics */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 28 }}>
        <MetricCard label="Peak Match Score" value="98%" color="var(--accent)" change="All-time high" />
        <MetricCard label="Algorithm Precision" value="94.2%" color="var(--green)" change="↑ +1.1% vs last run" />
        <MetricCard label="Avg. Rank Time" value="89ms" color="var(--yellow)" change="↓ 12ms faster" />
      </div>

      {/* 2-col */}
      <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 28 }}>
        <Card>
          <CardTitle>Algorithm Performance</CardTitle>
          {algoPerf.map((a, i) => <ProgBar key={i} label={a.label} val={a.val} color={a.color} />)}
        </Card>

        <Card>
          <CardTitle>Ranking Volume (7 Days)</CardTitle>
          <MiniChart vals={chartData} />
          <div style={{ marginTop: 20 }}>
            <InfoRow dotColor="var(--accent)" label="Total pairs ranked" value="2,341" />
            <InfoRow dotColor="var(--green)" label="High-confidence matches >85%" value="387" />
            <InfoRow dotColor="var(--yellow)" label="Flagged for review" value="12" />
          </div>
        </Card>
      </div>

      {/* Full-width table */}
      <Card style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "20px 24px 16px", borderBottom: "1px solid var(--border)" }}>
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16 }}>Top Match Rankings</span>
        </div>
        <div className="table-wrap" style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Jobseeker</th>
                <th>Position</th>
                <th>Skill</th>
                <th>Exp.</th>
                <th>Location</th>
                <th>Salary</th>
                <th>Overall</th>
              </tr>
            </thead>
            <tbody>
              {rankings.map((r, i) => (
                <tr key={i}>
                  <td style={{ fontSize: 18, width: 50 }}>
                    {i < 3 ? rankMedals[i] : <span style={{ color: "var(--muted)", fontWeight: 600 }}>#{i + 1}</span>}
                  </td>
                  <td style={{ fontWeight: 600, whiteSpace: "nowrap" }}>{r.name}</td>
                  <td style={{ color: "var(--muted)", fontSize: 13, whiteSpace: "nowrap" }}>{r.pos}</td>
                  <td><ScoreBadge score={r.skill} /></td>
                  <td><ScoreBadge score={r.exp} /></td>
                  <td><ScoreBadge score={r.loc} /></td>
                  <td><ScoreBadge score={r.salary} /></td>
                  <td>
                    <span style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 800,
                      fontSize: 18,
                      color: overallColor(r.overall),
                    }}>
                      {r.overall}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

/* ─────────────────────────────────────────────
   APP ROOT
───────────────────────────────────────────── */
export default function App() {
  const [page, setPage] = useState("Home");

  const renderPage = () => {
    switch (page) {
      case "Home":      return <HomePage setPage={setPage} />;
      case "Jobseeker": return <JobseekerPage />;
      case "Employer":  return <EmployerPage />;
      case "Rankings":  return <RankingsPage />;
      default:          return <HomePage setPage={setPage} />;
    }
  };

  return (
    <>
      <GlobalStyle />
      <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
        <Nav page={page} setPage={setPage} />
        <main>{renderPage()}</main>
      </div>
    </>
  );
}
