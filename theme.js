(() => {
  const KEY = "norcal-cubers-settings-v1";
  const defaults = { theme: "light", accent: "purple", compact: false, showHints: true };
  const accents = { purple:"#6558e8", blue:"#3975df", teal:"#159b91", pink:"#d64f91", orange:"#d77b32" };
  function read() {
    try { return { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; }
    catch { return { ...defaults }; }
  }
  function apply(settings = read()) {
    const root = document.documentElement;
    root.dataset.theme = settings.theme;
    root.dataset.compact = settings.compact ? "true" : "false";
    root.dataset.showHints = settings.showHints === false ? "false" : "true";
    root.style.setProperty("--site-accent", accents[settings.accent] || accents.purple);
    root.style.setProperty("--site-accent-soft", (settings.accent === "blue" ? "#eaf1ff" : settings.accent === "teal" ? "#e5f7f5" : settings.accent === "pink" ? "#fceaf3" : settings.accent === "orange" ? "#fff1e4" : "#eeecff"));
    let style = document.getElementById("norcal-theme-styles");
    if (!style) { style = document.createElement("style"); style.id = "norcal-theme-styles"; document.head.appendChild(style); }
    style.textContent = `
      :root{--accent:var(--site-accent);--accent-soft:var(--site-accent-soft)}
      body{background:var(--page-bg)!important;color:var(--page-ink)!important}
      header{background:var(--surface)!important;border-color:var(--line)!important}
      nav a{color:var(--muted)!important}nav a:hover,nav a.active{color:var(--accent)!important}
      .logo{color:var(--page-ink)!important}
      .main-card,.side-card,.card,#message,.comp,.stat,.timer-zone,.settings-card,.setting-row{background:var(--surface)!important;border-color:var(--line)!important;color:var(--page-ink)!important}
      .intro,.sub,.details,.meta,.note,.hero p,.card p,.timer-hint,.empty,.status,.count,.eyebrow,.stat-label,.powered,footer{color:var(--muted)!important}
      .timer-value,h1,h2,.hero h1{color:var(--page-ink)}
      button,select,input{background:var(--surface)!important;color:var(--page-ink)!important;border-color:var(--line)!important}
      button.primary{background:var(--accent)!important;border-color:var(--accent)!important;color:white!important}
      .timer-zone.ready{background:var(--ready-bg)!important;border-color:var(--ready-border)!important}
      .timer-zone.ready .timer-value{color:var(--ready-ink)!important}
      .status.open{background:#e6f5eb!important;color:#176b36!important}
      .status.almost{background:#fff2d8!important;color:#855400!important}
      .status.full{background:#fde8e8!important;color:#a12626!important}
      .status.waitlist{background:#eee9ff!important;color:#5b3a9b!important}
      .status.closed,.status.check,.status.upcoming{background:#eee!important;color:#555!important}
      .settings-card{box-shadow:0 8px 26px rgba(27,39,75,.035)}
      html[data-theme="dark"]{--page-bg:#111827;--page-ink:#edf1f8;--surface:#1b2535;--line:#303c50;--muted:#9aa8bd;--ready-bg:#16372e;--ready-border:#28634e;--ready-ink:#7ee0b2}
      html[data-theme="midnight"]{--page-bg:#090d1b;--page-ink:#eef0ff;--surface:#121a2d;--line:#26314d;--muted:#9aa6c5;--ready-bg:#15352d;--ready-border:#28634e;--ready-ink:#7ee0b2}
      html[data-theme="pastel"]{--page-bg:#f5f0ff;--page-ink:#33294a;--surface:#fffaff;--line:#e8dcf4;--muted:#887a9d;--ready-bg:#e9f8ef;--ready-border:#c3e8d1;--ready-ink:#16845b}
      html[data-theme="light"]{--page-bg:#f4f6fb;--page-ink:#172033;--surface:#fff;--line:#e5e9f1;--muted:#748096;--ready-bg:#edfbf4;--ready-border:#bfe8d1;--ready-ink:#16845b}
      html[data-compact="true"] .main-card{padding:16px}
      html[data-compact="true"] .timer-zone{min-height:220px}
      html[data-compact="true"] .scramble-wrap{min-height:60px}
      html[data-show-hints="false"] .timer-hint{display:none!important}
    `;
  }
  function save(settings) { localStorage.setItem(KEY, JSON.stringify(settings)); apply(settings); }
  window.NorCalSettings = { read, save, apply, accents };
  apply();
})();