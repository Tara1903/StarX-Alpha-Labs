/**
 * Self-Contained Interactive Demo HTML Generator
 * StarX Alpha Labs — Design Studio Ecosystem
 * 
 * Generates production-grade, 100% self-contained interactive prototype HTML
 * with embedded CSS, responsive layouts, glassmorphic styling, and interactive behaviors.
 * Zero external scripts or CDN dependencies — immune to CSP blocking or network issues.
 */

export interface DemoHtmlOptions {
  title: string;
  divisionSlug?: string;
  industrySlug?: string;
  solutionSlug?: string;
  description?: string;
  selectedFeatures?: string[];
  planName?: string;
  planPriceINR?: number;
  themePreference?: string;
  deviceType?: "DESKTOP" | "TABLET" | "MOBILE";
  primaryColor?: string;
}

export function buildSelfContainedInteractiveDemoHtml(options: DemoHtmlOptions): string {
  const title = (options.title || "StarX Digital Solution").trim();
  const division = (options.divisionSlug || "starx-web").toLowerCase();
  const industry = (options.industrySlug || "technology").toLowerCase().replace(/-/g, " ");
  const description = options.description?.trim() || 
    "Engineered with responsive layouts, cloud microservices, defense-grade security, and high-performance interactive interfaces.";
  const features = (options.selectedFeatures && options.selectedFeatures.length > 0)
    ? options.selectedFeatures
    : [
        "Cloud Data Synchronization & Realtime Store",
        "Role-Based Access Control & User Auth",
        "Automated Business Telemetry & Reporting",
        "Adaptive Liquid Glass Responsive Interface",
      ];
  const planName = options.planName || "Enterprise Architecture";
  const primaryColor = options.primaryColor || "#00D9FF";
  const isApp = division === "starx-apps" || division.includes("app");
  const isWeb = division === "starx-web" || division.includes("web");
  const isSaaS = division === "starx-saas" || division.includes("saas");
  const isAI = division === "starx-ai" || division.includes("ai");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)} — Interactive Prototype</title>
  <style>
    /* CSS Reset & Foundations */
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    :root {
      --bg-base: #030B24;
      --bg-surface: #071638;
      --bg-card: rgba(11, 26, 64, 0.75);
      --bg-glass: rgba(15, 32, 75, 0.65);
      --border-subtle: rgba(255, 255, 255, 0.08);
      --border-cyan: rgba(0, 217, 255, 0.25);
      --border-cyan-glow: rgba(0, 217, 255, 0.5);
      --cyan: ${primaryColor};
      --azure: #087BFF;
      --purple: #873BFF;
      --emerald: #10B981;
      --amber: #F59E0B;
      --rose: #F43F5E;
      --text-main: #FFFFFF;
      --text-muted: #94A3B8;
      --text-sub: #CBD5E1;
      --font-stack: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
    }

    body {
      background-color: var(--bg-base);
      color: var(--text-main);
      font-family: var(--font-stack);
      line-height: 1.5;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      overflow-x: hidden;
      background-image: 
        radial-gradient(circle at 15% 15%, rgba(0, 217, 255, 0.08) 0%, transparent 40%),
        radial-gradient(circle at 85% 65%, rgba(135, 59, 255, 0.08) 0%, transparent 45%);
    }

    /* Navbar */
    .app-header {
      position: sticky;
      top: 0;
      z-index: 50;
      background: rgba(3, 11, 36, 0.88);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-bottom: 1px solid var(--border-cyan);
      padding: 12px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    .brand-group {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .brand-icon {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      background: linear-gradient(135deg, var(--cyan), var(--azure));
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 900;
      font-size: 18px;
      color: #030B24;
      box-shadow: 0 0 20px rgba(0, 217, 255, 0.4);
      flex-shrink: 0;
    }
    .brand-meta h1 {
      font-size: 15px;
      font-weight: 800;
      color: var(--text-main);
      display: flex;
      align-items: center;
      gap: 8px;
      letter-spacing: -0.01em;
    }
    .brand-meta p {
      font-size: 11px;
      color: var(--text-muted);
      font-family: var(--font-mono);
      text-transform: uppercase;
    }
    .header-nav {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .badge-pill {
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 9999px;
      background: rgba(0, 217, 255, 0.12);
      border: 1px solid var(--border-cyan);
      color: var(--cyan);
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    .badge-pill.status-live {
      background: rgba(16, 185, 129, 0.15);
      border-color: rgba(16, 185, 129, 0.35);
      color: #34D399;
    }
    .pulse-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background-color: #34D399;
      box-shadow: 0 0 8px #34D399;
      animation: pulseAnim 2s infinite;
    }
    @keyframes pulseAnim {
      0% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.4; transform: scale(1.3); }
      100% { opacity: 1; transform: scale(1); }
    }

    .btn-action {
      background: linear-gradient(135deg, var(--cyan), var(--azure));
      color: #030B24;
      font-size: 12px;
      font-weight: 800;
      padding: 7px 16px;
      border-radius: 8px;
      border: none;
      cursor: pointer;
      box-shadow: 0 0 15px rgba(0, 217, 255, 0.3);
      transition: all 0.2s ease;
    }
    .btn-action:hover {
      box-shadow: 0 0 25px rgba(0, 217, 255, 0.6);
      transform: translateY(-1px);
    }
    .btn-ghost {
      background: rgba(255, 255, 255, 0.05);
      color: var(--text-sub);
      font-size: 12px;
      font-weight: 600;
      padding: 7px 14px;
      border-radius: 8px;
      border: 1px solid var(--border-subtle);
      cursor: pointer;
      transition: all 0.2s;
    }
    .btn-ghost:hover {
      background: rgba(255, 255, 255, 0.1);
      color: #FFFFFF;
      border-color: var(--border-cyan);
    }

    /* Main Container */
    .main-wrapper {
      max-width: 1200px;
      margin: 0 auto;
      width: 100%;
      padding: 24px 20px 48px;
      display: flex;
      flex-direction: column;
      gap: 24px;
      flex: 1;
    }

    /* Hero Section */
    .hero-panel {
      background: var(--bg-card);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid var(--border-cyan);
      border-radius: 20px;
      padding: 32px;
      display: flex;
      flex-direction: column;
      gap: 20px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.6), 0 0 30px rgba(0, 217, 255, 0.1);
      position: relative;
      overflow: hidden;
    }
    .hero-panel::after {
      content: "";
      position: absolute;
      top: 0;
      right: 0;
      width: 300px;
      height: 300px;
      background: radial-gradient(circle, rgba(0, 217, 255, 0.15) 0%, transparent 70%);
      pointer-events: none;
    }
    .hero-badge-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }
    .hero-title {
      font-size: 32px;
      font-weight: 900;
      line-height: 1.2;
      letter-spacing: -0.02em;
    }
    .gradient-cyan {
      background: linear-gradient(90deg, #00D9FF, #38BDF8, #818CF8);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .hero-desc {
      font-size: 14px;
      color: var(--text-sub);
      max-width: 800px;
      line-height: 1.6;
    }
    .hero-actions-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
      padding-top: 4px;
    }

    /* Telemetry KPI Cards */
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 16px;
    }
    .kpi-card {
      background: var(--bg-glass);
      backdrop-filter: blur(12px);
      border: 1px solid var(--border-subtle);
      border-radius: 16px;
      padding: 18px 20px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      transition: all 0.2s ease;
    }
    .kpi-card:hover {
      border-color: var(--border-cyan);
      box-shadow: 0 4px 20px rgba(0, 217, 255, 0.12);
      transform: translateY(-2px);
    }
    .kpi-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 11px;
      font-family: var(--font-mono);
      color: var(--text-muted);
      text-transform: uppercase;
    }
    .kpi-val {
      font-size: 24px;
      font-weight: 900;
      font-family: var(--font-mono);
      color: var(--text-main);
    }
    .kpi-delta {
      font-size: 11px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .delta-up { color: #34D399; }
    .delta-cyan { color: var(--cyan); }

    /* Interactive Showcase Section */
    .interactive-showcase {
      background: var(--bg-card);
      backdrop-filter: blur(20px);
      border: 1px solid var(--border-cyan);
      border-radius: 20px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
    .showcase-header {
      background: rgba(7, 22, 56, 0.95);
      border-bottom: 1px solid var(--border-subtle);
      padding: 12px 20px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .tabs-bar {
      display: flex;
      align-items: center;
      gap: 6px;
      background: rgba(0, 0, 0, 0.3);
      padding: 4px;
      border-radius: 10px;
      border: 1px solid var(--border-subtle);
    }
    .tab-btn {
      background: transparent;
      border: none;
      color: var(--text-muted);
      font-size: 12px;
      font-weight: 700;
      padding: 6px 14px;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .tab-btn.active {
      background: rgba(0, 217, 255, 0.2);
      color: var(--cyan);
      border: 1px solid var(--border-cyan);
    }
    .tab-btn:hover:not(.active) {
      color: var(--text-main);
    }

    .showcase-body {
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    /* Simulation Stream / Graph view */
    .stream-grid {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 20px;
    }
    @media (max-width: 860px) {
      .stream-grid { grid-template-columns: 1fr; }
    }

    .chart-container {
      background: rgba(3, 11, 36, 0.6);
      border: 1px solid var(--border-subtle);
      border-radius: 14px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .chart-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .chart-bars {
      display: flex;
      align-items: flex-end;
      gap: 10px;
      height: 140px;
      padding-top: 10px;
    }
    .bar-col {
      flex: 1;
      background: linear-gradient(180deg, var(--cyan), rgba(8, 123, 255, 0.2));
      border-radius: 6px 6px 0 0;
      transition: height 0.5s ease;
      position: relative;
    }
    .bar-col:hover {
      filter: brightness(1.2);
    }
    .bar-label {
      font-size: 10px;
      font-family: var(--font-mono);
      color: var(--text-muted);
      text-align: center;
      margin-top: 8px;
    }

    .activity-feed {
      background: rgba(3, 11, 36, 0.6);
      border: 1px solid var(--border-subtle);
      border-radius: 14px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .feed-item {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      padding: 8px 10px;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--border-subtle);
      font-size: 12px;
    }
    .feed-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      margin-top: 5px;
      flex-shrink: 0;
    }

    /* Features Grid */
    .features-panel {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .section-title {
      font-size: 16px;
      font-weight: 800;
      color: var(--text-main);
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 16px;
    }
    .feature-card {
      background: var(--bg-glass);
      backdrop-filter: blur(12px);
      border: 1px solid var(--border-subtle);
      border-radius: 14px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      position: relative;
      transition: all 0.2s;
    }
    .feature-card:hover {
      border-color: var(--border-cyan);
      box-shadow: 0 6px 20px rgba(0, 217, 255, 0.1);
      transform: translateY(-2px);
    }
    .feat-icon {
      font-size: 18px;
      color: var(--cyan);
    }
    .feat-name {
      font-size: 13px;
      font-weight: 700;
      color: var(--text-main);
    }
    .feat-desc {
      font-size: 11px;
      color: var(--text-muted);
      line-height: 1.5;
    }

    /* Security & SLA Footer Strip */
    .security-strip {
      background: rgba(7, 22, 56, 0.5);
      border: 1px solid var(--border-subtle);
      border-radius: 14px;
      padding: 16px 20px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-around;
      gap: 16px;
      font-size: 11px;
      font-family: var(--font-mono);
      color: var(--text-muted);
    }
    .security-item {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .security-item strong {
      color: var(--text-sub);
    }

    /* Prototype Footer */
    .app-footer {
      border-top: 1px solid var(--border-subtle);
      background: rgba(3, 11, 36, 0.9);
      padding: 14px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 11px;
      color: var(--text-muted);
      font-family: var(--font-mono);
    }

    /* Toast Notification */
    .toast-box {
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: #071638;
      border: 1px solid var(--border-cyan-glow);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.8), 0 0 20px rgba(0, 217, 255, 0.3);
      padding: 12px 20px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 700;
      color: #FFFFFF;
      display: flex;
      align-items: center;
      gap: 10px;
      transform: translateY(100px);
      opacity: 0;
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      z-index: 999;
      pointer-events: none;
    }
    .toast-box.show {
      transform: translateY(0);
      opacity: 1;
    }
  </style>
</head>
<body>
  <!-- Prototype Navigation Bar -->
  <header class="app-header">
    <div class="brand-group">
      <div class="brand-icon">✦</div>
      <div class="brand-meta">
        <h1>${escapeHtml(title)}</h1>
        <p>${escapeHtml(division.toUpperCase())} • ${escapeHtml(industry.toUpperCase())}</p>
      </div>
    </div>

    <div class="header-nav">
      <span class="badge-pill status-live">
        <span class="pulse-dot"></span>
        Interactive Live Demo
      </span>
      <span class="badge-pill">${escapeHtml(planName)}</span>
      <button class="btn-action" onclick="triggerAction('Initialize System Environment')">Test Live Action</button>
      <button class="btn-ghost" onclick="triggerAction('Export Architecture Schema')">Inspect Telemetry</button>
    </div>
  </header>

  <!-- Main Canvas Container -->
  <main class="main-wrapper">
    <!-- Hero Architectural Banner -->
    <section class="hero-panel">
      <div class="hero-badge-row">
        <span class="badge-pill">⚡ ARCHITECTURE ARCHETYPE</span>
        <span class="badge-pill" style="color: var(--purple); border-color: rgba(135,59,255,0.4); background: rgba(135,59,255,0.1);">
          Liquid Glass UI
        </span>
        <span class="badge-pill status-live">Operational</span>
      </div>

      <div class="hero-title">
        ${escapeHtml(title)}: <span class="gradient-cyan">High-Fidelity Interactive Solution</span>
      </div>

      <p class="hero-desc">
        ${escapeHtml(description)}
      </p>

      <div class="hero-actions-row">
        <button class="btn-action" onclick="triggerAction('Simulating Cloud Gateway Deploy...')">
          🚀 Run Interactive Simulation
        </button>
        <button class="btn-ghost" onclick="triggerAction('Loading RBAC & Multi-tenant Policies')">
          🛡️ View Security Matrix
        </button>
        <button class="btn-ghost" onclick="triggerAction('API Endpoint Handshake Verified')">
          ⚡ Check Latency (12ms)
        </button>
      </div>
    </section>

    <!-- Operational KPI Telemetry Grid -->
    <section class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-top">
          <span>Active Edge Sessions</span>
          <span>LIVE</span>
        </div>
        <div class="kpi-val" id="kpi-users">1,482</div>
        <div class="kpi-delta delta-up">↑ +14.2% vs last hour</div>
      </div>

      <div class="kpi-card">
        <div class="kpi-top">
          <span>Response Latency (p99)</span>
          <span>GLOBAL CDN</span>
        </div>
        <div class="kpi-val" id="kpi-latency">14 ms</div>
        <div class="kpi-delta delta-cyan">⚡ Sub-second execution</div>
      </div>

      <div class="kpi-card">
        <div class="kpi-top">
          <span>Security & Firewall</span>
          <span>ACTIVE</span>
        </div>
        <div class="kpi-val" style="color: #34D399;">100%</div>
        <div class="kpi-delta delta-up">🛡️ OWASP Hardened</div>
      </div>

      <div class="kpi-card">
        <div class="kpi-top">
          <span>Platform SLA</span>
          <span>UPTIME</span>
        </div>
        <div class="kpi-val">99.99%</div>
        <div class="kpi-delta delta-cyan">High-Availability Pods</div>
      </div>
    </section>

    <!-- Central Interactive Workspace -->
    <section class="interactive-showcase">
      <div class="showcase-header">
        <div class="tabs-bar">
          <button class="tab-btn active" onclick="switchTab('analytics', this)">Real-Time Telemetry</button>
          <button class="tab-btn" onclick="switchTab('audit', this)">Operational Events</button>
          <button class="tab-btn" onclick="switchTab('config', this)">Solution Config</button>
        </div>
        <div style="font-size: 11px; font-family: var(--font-mono); color: var(--cyan);">
          STATUS: SYNCHRONIZED
        </div>
      </div>

      <div class="showcase-body">
        <div class="stream-grid" id="view-analytics">
          <!-- Live Simulated Bar Chart -->
          <div class="chart-container">
            <div class="chart-header">
              <span style="font-size: 13px; font-weight: 700; color: #FFFFFF;">Throughput & Request Ingestion</span>
              <span style="font-size: 11px; font-family: var(--font-mono); color: var(--cyan);" id="chart-pulse">3,420 req/sec</span>
            </div>
            <div class="chart-bars">
              <div class="bar-col" style="height: 65%;"><div class="bar-label">00:00</div></div>
              <div class="bar-col" style="height: 78%;"><div class="bar-label">04:00</div></div>
              <div class="bar-col" style="height: 52%;"><div class="bar-label">08:00</div></div>
              <div class="bar-col" style="height: 94%;"><div class="bar-label">12:00</div></div>
              <div class="bar-col" style="height: 82%;"><div class="bar-label">16:00</div></div>
              <div class="bar-col" style="height: 98%;"><div class="bar-label">20:00</div></div>
              <div class="bar-col" style="height: 88%;" id="live-bar"><div class="bar-label">NOW</div></div>
            </div>
          </div>

          <!-- Real-Time Activity Feed -->
          <div class="activity-feed">
            <div style="font-size: 13px; font-weight: 700; color: #FFFFFF; margin-bottom: 4px;">Live Ingestion Stream</div>
            <div class="feed-item">
              <span class="feed-dot" style="background-color: var(--cyan);"></span>
              <div>
                <strong style="color: #FFFFFF;">Tenant Auth Verified</strong>
                <p style="color: var(--text-muted); font-size: 10px;">JWT session granted • Edge Node ap-south-1</p>
              </div>
            </div>
            <div class="feed-item">
              <span class="feed-dot" style="background-color: var(--emerald);"></span>
              <div>
                <strong style="color: #FFFFFF;">PostgreSQL Mutation Synced</strong>
                <p style="color: var(--text-muted); font-size: 10px;">Record committed in 1.4ms with WAL replica</p>
              </div>
            </div>
            <div class="feed-item">
              <span class="feed-dot" style="background-color: var(--purple);"></span>
              <div>
                <strong style="color: #FFFFFF;">AI Pipeline Evaluation</strong>
                <p style="color: var(--text-muted); font-size: 10px;">Semantic retrieval executed in 8ms</p>
              </div>
            </div>
          </div>
        </div>

        <div id="view-audit" style="display: none; padding: 12px 0;">
          <div style="background: rgba(3,11,36,0.6); border: 1px solid var(--border-subtle); border-radius: 12px; padding: 20px;">
            <h4 style="font-size: 14px; font-weight: 700; margin-bottom: 12px;">Security & Operational Audit Log</h4>
            <p style="font-size: 12px; color: var(--text-muted); line-height: 1.6;">
              All endpoints, database queries, and cloud microservices are encrypted via TLS 1.3 and audited in immutable ledger logs.
              Zero unauthorized anomalies detected over the last 30-day reporting window.
            </p>
          </div>
        </div>

        <div id="view-config" style="display: none; padding: 12px 0;">
          <div style="background: rgba(3,11,36,0.6); border: 1px solid var(--border-subtle); border-radius: 12px; padding: 20px;">
            <h4 style="font-size: 14px; font-weight: 700; margin-bottom: 12px;">Active Commercial Scope</h4>
            <p style="font-size: 12px; color: var(--text-muted); line-height: 1.6;">
              Division: <strong style="color: #FFFFFF;">${escapeHtml(division.toUpperCase())}</strong> • 
              Plan: <strong style="color: var(--cyan);">${escapeHtml(planName)}</strong> • 
              Architecture: <strong style="color: #FFFFFF;">Liquid Glass Responsive System</strong>
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Project Specific Feature Matrix -->
    <section class="features-panel">
      <div class="section-title">
        <span style="color: var(--cyan);">✦</span>
        <span>Included Architectural Deliverables & Features</span>
      </div>
      <div class="features-grid">
        ${features.map((feat) => `
          <div class="feature-card">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span class="feat-icon">✦</span>
              <span style="font-size: 9px; font-family: var(--font-mono); color: #34D399; background: rgba(16,185,129,0.15); padding: 2px 6px; border-radius: 4px;">VERIFIED</span>
            </div>
            <div class="feat-name">${escapeHtml(feat)}</div>
            <p class="feat-desc">Configured and validated according to your StarX project specifications with enterprise guarantees.</p>
          </div>
        `).join("")}
      </div>
    </section>

    <!-- Trust & Hardening Strip -->
    <section class="security-strip">
      <div class="security-item"><span>🛡️</span> <strong>OWASP Top 10 Hardened</strong></div>
      <div class="security-item"><span>🔒</span> <strong>256-Bit SSL/TLS Encrypted</strong></div>
      <div class="security-item"><span>⚡</span> <strong>Sub-Second Edge TTFB</strong></div>
      <div class="security-item"><span>🚀</span> <strong>Production Ready Deployment</strong></div>
    </section>
  </main>

  <!-- Prototype Footer -->
  <footer class="app-footer">
    <div>StarX Alpha Labs • Design Studio Interactive Prototype</div>
    <div>System Build: v1.0.0 • Verified</div>
  </footer>

  <!-- Toast Element -->
  <div class="toast-box" id="prototype-toast">
    <span style="color: var(--cyan);">✦</span>
    <span id="toast-text">Action executed</span>
  </div>

  <script>
    // Self-contained Interactive Controller (No external scripts needed)
    function showToast(message) {
      var toast = document.getElementById('prototype-toast');
      var toastText = document.getElementById('toast-text');
      if (!toast || !toastText) return;
      toastText.textContent = message;
      toast.classList.add('show');
      setTimeout(function() {
        toast.classList.remove('show');
      }, 2600);
    }

    function triggerAction(actionName) {
      showToast('✓ ' + actionName);
    }

    function switchTab(tabId, btn) {
      var views = ['analytics', 'audit', 'config'];
      views.forEach(function(v) {
        var el = document.getElementById('view-' + v);
        if (el) el.style.display = (v === tabId) ? 'block' : 'none';
      });

      var btns = document.querySelectorAll('.tab-btn');
      btns.forEach(function(b) { b.classList.remove('active'); });
      if (btn) btn.classList.add('active');
      showToast('Switched view to ' + tabId.toUpperCase());
    }

    // Live Telemetry Simulation
    setInterval(function() {
      var usersEl = document.getElementById('kpi-users');
      if (usersEl) {
        var current = parseInt(usersEl.textContent.replace(/,/g, ''), 10) || 1480;
        var diff = Math.floor(Math.random() * 7) - 3;
        usersEl.textContent = (current + diff).toLocaleString();
      }
      var liveBar = document.getElementById('live-bar');
      if (liveBar) {
        var newH = Math.floor(Math.random() * 30) + 65;
        liveBar.style.height = newH + '%';
      }
    }, 3200);
  </script>
</body>
</html>`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
