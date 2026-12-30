// Card Forge frontend. Plain ESM, no build step.
// Lives in a Lumiverse sidebar tab (floating panel fallback).
// Supports Automatic (Lumiverse theme variables) plus 6 curated studio themes.

const ICON = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16l1-4 8-8 3 3-8 8z"/><path d="M11 6l3 3"/><path d="M15 14v4M13 16h4"/></svg>';

const SECTIONS = [
  ["Basics", [["name", "Name", 1], ["tags", "Tags (comma-separated)", 1]]],
  ["Character", [["description", "Description", 7], ["personality", "Personality", 4]]],
  ["Scenario and messages", [["scenario", "Scenario", 4], ["first_mes", "First message", 7],
    ["alternate_greetings", "Alternate greetings (separate with a line containing ---)", 4], ["mes_example", "Example dialogue", 7]]],
  ["Lorebook", [["lorebook", "Lorebook entries. Per entry: title on the first line, a line starting with Keys: (comma-separated triggers), then the content. Separate entries with a line containing ---", 8]]],
  ["Advanced", [["system_prompt", "System prompt", 3], ["post_history_instructions", "Post-history instructions", 3], ["creator_notes", "Creator notes", 3]]],
];

const THEMES = [
  { id: "auto", name: "Automatic", desc: "Lumiverse theme", sw: "linear-gradient(135deg, var(--lumiverse-bg, #18181b) 50%, var(--lumiverse-primary, #e8797e) 50%)" },
  { id: "midnight", name: "Midnight", desc: "Obsidian & rose", sw: "linear-gradient(135deg, #0e0e11 55%, #e8797e 55%)" },
  { id: "paper", name: "Paper", desc: "Warm daylight", sw: "linear-gradient(135deg, #faf9f6 55%, #c94b54 55%)" },
  { id: "nocturne", name: "Nocturne", desc: "Indigo & blue", sw: "linear-gradient(135deg, #0d1019 55%, #7aa7f9 55%)" },
  { id: "forest", name: "Forest", desc: "Pine & sage", sw: "linear-gradient(135deg, #0c1311 55%, #58c58a 55%)" },
  { id: "amber", name: "Amber", desc: "Espresso & gold", sw: "linear-gradient(135deg, #14100d 55%, #e6ab54 55%)" },
  { id: "velvet", name: "Velvet", desc: "Plum & orchid", sw: "linear-gradient(135deg, #130e17 55%, #c58bf0 55%)" },
];
const THEME_IDS = new Set(THEMES.map((t) => t.id));
const REF_COLORS = [
  "linear-gradient(150deg, #a65066, #3c2238)",
  "linear-gradient(150deg, #446da6, #1f2d47)",
  "linear-gradient(150deg, #3d8469, #1a3a2f)",
  "linear-gradient(150deg, #a67b3b, #3d2c15)",
  "linear-gradient(150deg, #7c52a3, #2c1c3e)",
];
const REF_DOTS = ["#e8797e", "#6aa9f8", "#58c98a", "#e9b454", "#c58bf0"];

const CSS = `
:host{
  all:initial;display:block;height:100%;
  --serif:"Iowan Old Style","Charter","Palatino Linotype",Palatino,"Noto Serif",Georgia,serif;
  --mono:var(--lumiverse-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace);
  font-family:var(--lumiverse-font-family,-apple-system,BlinkMacSystemFont,"Inter","Segoe UI",system-ui,sans-serif);
  font-size:13.5px;line-height:1.5;
  -webkit-font-smoothing:antialiased;
}
*,*::before,*::after{box-sizing:border-box}
[hidden]{display:none!important}

/* === THEMES === */
.app{
  /* Default: auto follows Lumiverse theme variables */
  --bg:var(--lumiverse-bg,#111015);
  --elev:var(--lumiverse-bg-elevated,#1b1922);
  --bg-input:color-mix(in srgb,var(--elev) 78%,var(--bg));
  --text:var(--lumiverse-text,#f2eff5);
  --pri:var(--lumiverse-primary,#e8797e);
  --pri-c:var(--lumiverse-primary-contrast,#1a0a0d);
  --danger:var(--lumiverse-danger,#ee7777);
  --blue:#6aa9f8;--green:#58c98a;--amber:#e9b454;
  --s1:color-mix(in srgb,var(--text) 5%,transparent);
  --s2:color-mix(in srgb,var(--text) 9.5%,transparent);
  --line:color-mix(in srgb,var(--text) 9%,transparent);
  --line-strong:color-mix(in srgb,var(--text) 16%,transparent);
  --tx2:color-mix(in srgb,var(--text) 76%,transparent);
  --tx3:color-mix(in srgb,var(--text) 50%,transparent);
  --muted:var(--tx2);--dim:var(--tx3);
  --tint:color-mix(in srgb,var(--pri) 14%,transparent);
  --tint-border:color-mix(in srgb,var(--pri) 28%,transparent);
  --scrim:rgba(8,8,12,.58);

  display:flex;flex-direction:column;height:100%;min-height:420px;position:relative;
  background:var(--bg);color:var(--text);overflow:hidden;
  transition:background .18s ease,color .18s ease;
}
.app[data-theme="midnight"]{
  --bg:#0e0e11;--elev:#16161b;--bg-input:#17171c;
  --text:#f3f3f6;--tx2:#b6b6c2;--tx3:#767686;--muted:#b6b6c2;--dim:#767686;
  --pri:#e8797e;--pri-c:#1b090c;--danger:#ee7777;
  --blue:#6aa9f8;--green:#58c98a;--amber:#e9b454;
  --s1:rgba(255,255,255,.045);--s2:rgba(255,255,255,.085);
  --line:rgba(255,255,255,.075);--line-strong:rgba(255,255,255,.14);
  --tint:rgba(232,121,126,.14);--tint-border:rgba(232,121,126,.28);
  --scrim:rgba(6,6,10,.62);
}
.app[data-theme="paper"]{
  --bg:#faf9f6;--elev:#ffffff;--bg-input:#f1f0ec;
  --text:#17171b;--tx2:#4c4c56;--tx3:#7e7e8a;--muted:#4c4c56;--dim:#7e7e8a;
  --pri:#c94b54;--pri-c:#ffffff;--danger:#c63d3d;
  --blue:#2a6bc4;--green:#218452;--amber:#aa710f;
  --s1:rgba(15,15,20,.04);--s2:rgba(15,15,20,.075);
  --line:rgba(15,15,20,.085);--line-strong:rgba(15,15,20,.16);
  --tint:rgba(201,75,84,.10);--tint-border:rgba(201,75,84,.24);
  --scrim:rgba(24,22,28,.28);
}
.app[data-theme="nocturne"]{
  --bg:#0d1019;--elev:#151a28;--bg-input:#141926;
  --text:#edf1fb;--tx2:#b2bcd4;--tx3:#6f7d9e;--muted:#b2bcd4;--dim:#6f7d9e;
  --pri:#7aa7f9;--pri-c:#091326;--danger:#f07f89;
  --blue:#7aa7f9;--green:#59cb9a;--amber:#ecc065;
  --s1:rgba(180,205,255,.05);--s2:rgba(180,205,255,.095);
  --line:rgba(180,205,255,.085);--line-strong:rgba(180,205,255,.16);
  --tint:rgba(122,167,249,.15);--tint-border:rgba(122,167,249,.3);
  --scrim:rgba(5,8,16,.64);
}
.app[data-theme="forest"]{
  --bg:#0c1311;--elev:#131f1b;--bg-input:#121d19;
  --text:#ebf3ef;--tx2:#b0c3b9;--tx3:#6c8277;--muted:#b0c3b9;--dim:#6c8277;
  --pri:#58c58a;--pri-c:#081c11;--danger:#ee7a7a;
  --blue:#69aee8;--green:#58c58a;--amber:#e6bc63;
  --s1:rgba(185,240,210,.05);--s2:rgba(185,240,210,.09);
  --line:rgba(185,240,210,.08);--line-strong:rgba(185,240,210,.15);
  --tint:rgba(88,197,138,.14);--tint-border:rgba(88,197,138,.28);
  --scrim:rgba(5,12,9,.64);
}
.app[data-theme="amber"]{
  --bg:#14100d;--elev:#1f1914;--bg-input:#1c1612;
  --text:#f6efe5;--tx2:#c8b8a4;--tx3:#8a7864;--muted:#c8b8a4;--dim:#8a7864;
  --pri:#e6ab54;--pri-c:#201204;--danger:#ef766e;
  --blue:#72abec;--green:#64c58c;--amber:#e6ab54;
  --s1:rgba(255,225,185,.05);--s2:rgba(255,225,185,.09);
  --line:rgba(255,225,185,.08);--line-strong:rgba(255,225,185,.15);
  --tint:rgba(230,171,84,.14);--tint-border:rgba(230,171,84,.28);
  --scrim:rgba(10,7,4,.64);
}
.app[data-theme="velvet"]{
  --bg:#130e17;--elev:#1d1524;--bg-input:#1a1320;
  --text:#f4eef9;--tx2:#c3b2d2;--tx3:#826f94;--muted:#c3b2d2;--dim:#826f94;
  --pri:#c58bf0;--pri-c:#1b0929;--danger:#f27789;
  --blue:#74a9f5;--green:#61c992;--amber:#e8b95c;
  --s1:rgba(230,200,255,.05);--s2:rgba(230,200,255,.09);
  --line:rgba(230,200,255,.08);--line-strong:rgba(230,200,255,.15);
  --tint:rgba(197,139,240,.14);--tint-border:rgba(197,139,240,.28);
  --scrim:rgba(8,4,12,.64);
}

/* === BASE CONTROLS === */
svg{width:16px;height:16px;flex:none}
button{
  font:inherit;color:inherit;cursor:pointer;
  border:0;background:var(--s1);border-radius:10px;
  padding:7px 12px;min-height:34px;
  transition:background .15s,color .15s,border-color .15s,opacity .15s;
}
button:hover:not(:disabled){background:var(--s2)}
button:focus-visible{outline:2px solid var(--pri);outline-offset:2px}
button:disabled{opacity:.4;cursor:default}
button.primary{background:var(--pri);color:var(--pri-c);font-weight:600;border-radius:99px}
button.primary:hover:not(:disabled){filter:brightness(1.06);background:var(--pri)}
button.stop,button.danger{background:var(--danger);color:#fff;font-weight:600;border-radius:99px}
button.stop:hover:not(:disabled),button.danger:hover:not(:disabled){filter:brightness(1.06);background:var(--danger)}
button.ghost{background:transparent;color:var(--tx2)}
button.ghost:hover:not(:disabled){background:var(--s1);color:var(--text)}
button.link{background:transparent;color:var(--pri);padding:2px 0;min-height:0;font-weight:600;font-size:12px}
button.link:hover:not(:disabled){background:transparent;text-decoration:underline}
button.mini{font-size:11.5px;min-height:26px;padding:0 10px;border-radius:99px;background:transparent;color:var(--tx2);border:1px solid var(--line-strong)}
button.mini:hover:not(:disabled){border-color:var(--pri);color:var(--pri);background:var(--tint)}
textarea,input,select{
  width:100%;font:inherit;color:var(--text);
  background:var(--s1);border:1px solid transparent;border-radius:10px;
  padding:8px 11px;outline:none;font-size:13px;
}
textarea{resize:vertical;line-height:1.52}
textarea:focus,input:focus,select:focus{border-color:var(--pri);background:var(--elev)}
input::placeholder,textarea::placeholder{color:var(--tx3)}
select option{background:var(--elev);color:var(--text)}
input[type=checkbox]{width:auto;margin:0;flex:none;accent-color:var(--pri)}

/* === SINGLE 48PX HEADER === */
.top{
  height:48px;flex:none;display:flex;align-items:center;gap:4px;
  padding:0 8px 0 10px;background:var(--bg);
  border-bottom:1px solid var(--line);position:relative;z-index:4;
}
.draft-btn{
  display:inline-flex;align-items:center;gap:6px;min-height:32px;
  padding:4px 6px 4px 4px;border-radius:10px;
  background:transparent;color:var(--text);min-width:0;flex-shrink:1;
}
.draft-btn:hover{background:var(--s1)}
.slot{
  width:24px;height:24px;flex:none;border-radius:7px;overflow:hidden;
  background:linear-gradient(150deg,color-mix(in srgb,var(--pri) 72%,#3d243b),color-mix(in srgb,var(--pri) 26%,#1e1726));
  display:grid;place-items:center;font:700 12px var(--serif);color:#fff;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);
}
.slot img{width:100%;height:100%;object-fit:cover;object-position:center top;display:block}
.draft-name{
  font-size:12.5px;font-weight:600;letter-spacing:-.01em;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:118px;
}
.chev{width:11px;height:11px;color:var(--tx3);flex:none}

.tabnav{margin:0 auto;display:inline-flex;align-items:center;gap:2px;flex:none}
.tabbtn{
  height:28px;min-height:28px;border-radius:8px;padding:0 9px;
  background:transparent;color:var(--tx3);font-size:12px;font-weight:500;
  display:inline-flex;align-items:center;gap:4px;white-space:nowrap;
}
.tabbtn:hover{background:var(--s1);color:var(--tx2)}
.tabbtn.on{background:var(--s2);color:var(--text);font-weight:600}
.tabbtn .cnt{font-family:var(--mono);font-size:9.5px;color:var(--tx3)}
.tabbtn.on .cnt{color:var(--pri)}
.tabbtn .dot{width:5px;height:5px;border-radius:50%;background:var(--amber);display:none}
.tabbtn.has .dot{display:inline-block;background:var(--pri)}
.tabbtn.warn .dot{display:inline-block;background:var(--amber)}

.top-acts{display:inline-flex;align-items:center;gap:2px;flex:none}
.icon-btn{
  width:28px;height:28px;min-height:28px;padding:0;border-radius:8px;
  background:transparent;color:var(--tx3);display:grid;place-items:center;flex:none;
}
.icon-btn:hover{background:var(--s1);color:var(--text)}
.icon-btn.on{background:var(--tint);color:var(--pri)}
.icon-btn svg{width:15px;height:15px}
.close-btn{min-height:28px;height:28px;padding:0 8px;font-size:12px}

@media (max-width:400px){
  .draft-name{display:none}
  .draft-btn{gap:3px;padding:4px}
  .tabbtn{padding:0 8px}
}

/* === LAYOUT === */
main{display:flex;flex-direction:column;flex:1;min-height:0}
.log,.pane{
  flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:14px;
  padding:15px 18px 16px;
}
.log>*,.pane>*{flex:none;width:100%;max-width:740px;margin-left:auto;margin-right:auto}
.pane{gap:12px}

/* === INTERVIEW READINESS RAIL (INSIDE WRITE PANE, ZERO HEADER COLLISION) === */
.write-progress{
  display:flex;flex-direction:column;gap:6px;
  padding-bottom:11px;border-bottom:1px solid var(--line);
}
.status-line{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:11.5px;color:var(--tx3)}
.status-line b{color:var(--tx2);font-weight:600}
.status-line button{font-size:11.5px}
.progress-rail{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}
.progress-rail button{
  min-height:0;padding:4px 0;background:transparent;border-radius:0;
  display:flex;align-items:center;
}
.progress-rail button:hover:not(:disabled){background:transparent}
.progress-rail button::before{
  content:"";display:block;width:100%;height:3px;border-radius:99px;
  background:var(--s2);transition:background .18s,opacity .18s;
}
.progress-rail button:hover::before{background:var(--line-strong)}
.progress-rail button.done::before{background:var(--pri);opacity:.92}

/* === CHAT / WRITE === */
.hint{margin:auto;padding:12px 0;text-align:center;color:var(--tx2);max-width:360px}
.blank{
  width:72px;height:96px;margin:0 auto 14px;border-radius:16px;
  border:1.5px dashed color-mix(in srgb,var(--pri) 65%,transparent);
  display:grid;place-items:center;font:700 34px var(--serif);color:var(--pri);
  background:var(--tint);transform:rotate(-3deg);
}
.hint b{display:block;color:var(--text);margin-bottom:4px;font:600 20px/1.25 var(--serif)}
.hint .desc{font-size:13px;color:var(--tx3);line-height:1.5}
.starters{display:flex;flex-direction:column;gap:6px;margin-top:16px;text-align:left}
.starters button{
  text-align:left;padding:10px 13px;border-radius:11px;
  background:var(--s1);color:var(--tx2);font-size:12.5px;
}
.starters button:hover{background:var(--s2);color:var(--text)}

.row{display:flex;flex-direction:column;gap:6px}
.row.user{align-items:flex-end}
.row.assistant{align-items:stretch}
.bubble{white-space:pre-wrap;overflow-wrap:anywhere}
.bubble.user{
  max-width:84%;background:var(--s1);color:var(--text);
  padding:9px 13px;border-radius:16px 16px 4px 16px;font-size:13.5px;line-height:1.48;
}
.bubble.assistant{
  background:transparent;padding:0;font-size:13.8px;line-height:1.64;color:var(--text);
}
.bubble.plan{
  padding:12px 14px;border-radius:12px;background:var(--tint);
  border-left:2.5px solid var(--pri);
}
.bubble.plan::before{content:"Card plan";display:block;font:600 15px var(--serif);margin-bottom:6px;color:var(--text)}
.bubble code{font-family:var(--mono);font-size:12px;background:var(--s2);padding:1px 5px;border-radius:5px}
.bubble em{color:var(--tx2)}
.dots::after{content:"...";animation:cfdots 1s steps(4) infinite}
@keyframes cfdots{0%{content:""}25%{content:"."}50%{content:".."}75%{content:"..."}}
details.think{font-size:12px;color:var(--tx3)}
details.think summary{cursor:pointer;color:var(--tx3);user-select:none}
details.think .tt{margin-top:5px;padding:6px 10px;border-left:2px solid var(--line-strong);white-space:pre-wrap;max-height:220px;overflow:auto;color:var(--tx2)}

.chips{display:flex;flex-direction:column;gap:6px;margin-top:2px}
.chips button{
  width:100%;display:flex;gap:10px;align-items:center;text-align:left;
  padding:9px 12px;border-radius:11px;min-height:36px;
  background:var(--s1);color:var(--tx2);font-size:12.5px;line-height:1.35;
  border:1px solid transparent;
}
.chips button:hover{background:var(--s2);color:var(--text)}
.chips button:not(.go)::before{
  content:"";width:15px;height:15px;flex:none;border-radius:50%;
  border:1.5px solid var(--line-strong);display:grid;place-items:center;
  font-size:9px;line-height:1;color:transparent;
}
.chips button.on{background:var(--tint);color:var(--text);border-color:var(--tint-border)}
.chips button.on::before{content:"\\2713";background:var(--pri);border-color:var(--pri);color:var(--pri-c)}
.chips button.go{justify-content:center;background:var(--pri);color:var(--pri-c);font-weight:600;border-radius:99px;margin-top:2px}
.voices{display:flex;flex-direction:column;gap:6px}
.voices button{
  text-align:left;padding:11px 13px;display:flex;flex-direction:column;gap:3px;
  border-radius:11px;background:var(--s1);border-left:2.5px solid var(--pri);
}
.voices button b{font-size:12.5px;color:var(--text)}
.voices button span{color:var(--tx2);font:italic 13.5px/1.48 var(--serif)}
.acts{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:1px}
.row.user .acts{justify-content:flex-end}
.acts button{
  font-size:11.5px;min-height:0;padding:2px 0;background:transparent;
  color:var(--tx3);border-radius:4px;
}
.acts button:hover{background:transparent;color:var(--tx2)}
.acts .sw{font-family:var(--mono);font-size:10.5px;color:var(--tx3)}
.err{
  margin:0 16px 8px;padding:9px 12px;border-radius:11px;
  background:color-mix(in srgb,var(--danger) 15%,transparent);
  border:1px solid color-mix(in srgb,var(--danger) 45%,transparent);
  font-size:12.5px;user-select:text;white-space:pre-wrap;word-break:break-word;
  display:flex;flex-direction:column;gap:6px;align-items:flex-start;
}

/* === FLOATING PILL COMPOSER === */
.dock{
  flex:none;padding:9px 14px 12px;display:flex;flex-direction:column;gap:8px;
  border-top:1px solid var(--line);background:var(--bg);
}
.dock>*{width:100%;max-width:740px;margin-left:auto;margin-right:auto}
.cta{display:flex;gap:8px;align-items:center}
.cta select{
  flex:1;min-width:0;font-size:12px;padding:6px 10px;border-radius:99px;
  background:var(--s1);border:1px solid transparent;color:var(--tx2);
}
.cta button{flex:none;min-height:30px;padding:0 14px;font-size:12px;margin-left:auto}
.composer{
  display:flex;gap:6px;align-items:flex-end;
  padding:5px 5px 5px 7px;border-radius:24px;
  background:var(--bg-input);border:1px solid var(--line-strong);
  transition:border-color .15s,box-shadow .15s;
}
.composer:focus-within{border-color:var(--pri);box-shadow:0 0 0 3px var(--tint)}
.comp-avs{
  display:inline-flex;align-items:center;padding:0 2px 0 0;min-height:28px;
  background:transparent;flex:none;border-radius:99px;align-self:center;
}
.comp-avs:hover{background:transparent;opacity:.85}
.comp-avs .ca{
  width:22px;height:22px;border-radius:50%;overflow:hidden;
  border:2px solid var(--bg-input);margin-left:-7px;
  display:grid;place-items:center;font:700 9.5px var(--serif);color:#fff;flex:none;
}
.comp-avs .ca:first-child{margin-left:0}
.comp-avs .ca img{width:100%;height:100%;object-fit:cover;object-position:center top;display:block}
.composer button.attach{
  width:28px;height:28px;min-height:28px;padding:0;flex:none;border-radius:50%;
  background:transparent;color:var(--tx3);font-size:19px;line-height:1;align-self:center;
}
.composer button.attach:hover{background:var(--s1);color:var(--text)}
.composer textarea{
  flex:1;min-width:0;resize:none;min-height:28px;max-height:140px;
  border:0;background:transparent;padding:4px 2px;font-size:13px;line-height:1.45;
}
.composer textarea:focus{background:transparent;border:0}
.composer button.send-btn{
  width:28px;height:28px;min-height:28px;padding:0;flex:none;border-radius:50%;
  display:grid;place-items:center;font-size:14px;font-weight:700;align-self:center;
}
.composer button.send-btn.stop{width:auto;padding:0 11px;font-size:11.5px;border-radius:99px}
.tray{display:flex;gap:8px;flex-wrap:wrap}
.tray .it{
  position:relative;display:flex;align-items:center;gap:6px;
  padding:4px 28px 4px 4px;border-radius:10px;background:var(--s1);max-width:100%;
}
.tray .it img{width:38px;height:38px;object-fit:cover;border-radius:7px}
.tray .it .nm,.atts .fchip{font-size:11.5px;max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tray .it .st{font-size:10.5px;color:var(--tx3)}
.tray .it button{position:absolute;top:4px;right:4px;width:20px;height:20px;min-height:0;padding:0;border-radius:50%;background:var(--s2);font-size:11px}
.atts{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.row.assistant .atts{justify-content:flex-start}
.atts img.thumb{max-width:150px;max-height:150px;border-radius:12px;object-fit:cover}
.atts .fchip{padding:4px 10px;border-radius:99px;background:var(--s1);color:var(--tx2)}

/* === OPEN-CANVAS REFS === */
.cast-row{
  display:flex;align-items:flex-start;gap:14px;overflow-x:auto;
  padding:2px 2px 12px;border-bottom:1px solid var(--line);
}
.cast-item{
  display:flex;flex-direction:column;align-items:center;gap:5px;flex:none;
  padding:0;min-height:0;background:transparent;color:var(--tx3);font-size:11px;font-weight:500;
}
.cast-item:hover:not(:disabled){background:transparent;color:var(--text)}
.cast-item .cav{
  width:44px;height:44px;border-radius:13px;overflow:hidden;
  display:grid;place-items:center;font:700 17px var(--serif);color:#fff;
  transition:transform .15s,box-shadow .15s;
}
.cast-item .cav img{width:100%;height:100%;object-fit:cover;object-position:center top;display:block}
.cast-item.on{color:var(--text);font-weight:600}
.cast-item.on .cav{box-shadow:0 0 0 2px var(--bg),0 0 0 4px var(--pri);transform:translateY(-1px)}
.cast-item.dim .cav{opacity:.42}
.cast-item .cav.add{
  background:transparent;color:var(--tx3);border:1.5px dashed var(--line-strong);
  font:300 20px/1 sans-serif;
}
.cast-item span.cname{max-width:56px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

.ref-src-bar{
  display:flex;flex-wrap:wrap;gap:6px;padding:8px 0 10px;border-bottom:1px solid var(--line);
}
.ref-src-bar button{font-size:12px;min-height:30px;padding:0 12px;border-radius:99px;background:var(--s1);color:var(--tx2)}
.ref-src-bar button:hover{color:var(--text);background:var(--s2)}
.refdrawer{
  padding:12px 0;border-bottom:1px solid var(--line);
  display:flex;flex-direction:column;gap:8px;
}
.mx-section{display:flex;flex-direction:column;gap:13px}
.mx-title-row{display:flex;align-items:center;gap:10px;position:relative}
.mx-title{flex:1;min-width:0}
.mx-title b{display:block;font-size:17px;font-weight:600;line-height:1.2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mx-title small{font-size:11.5px;color:var(--tx3)}
.mx-title small code{font-family:var(--mono);font-size:10.5px;color:var(--tx2)}
.sw-tog{
  width:34px;height:20px;min-height:20px;border-radius:99px;padding:2px;
  background:var(--s2);position:relative;flex:none;
}
.sw-tog:hover:not(:disabled){background:var(--line-strong)}
.sw-tog::after{
  content:"";display:block;width:16px;height:16px;border-radius:50%;
  background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);
  transition:transform .18s cubic-bezier(.22,1,.36,1);
}
.sw-tog.on{background:var(--pri)}
.sw-tog.on::after{transform:translateX(14px)}
.mx-menu{
  position:absolute;top:34px;right:0;z-index:12;min-width:176px;padding:5px;
  border-radius:12px;background:var(--elev);
  box-shadow:0 16px 40px rgba(0,0,0,.42),0 0 0 1px var(--line-strong);
  display:flex;flex-direction:column;gap:1px;
}
.mx-menu button{
  font-size:12px;color:var(--text);background:transparent;border-radius:7px;
  padding:7px 10px;min-height:30px;text-align:left;
  display:flex;justify-content:space-between;align-items:center;gap:10px;
}
.mx-menu button:hover:not(:disabled){background:var(--s1)}
.mx-menu button small{font-family:var(--mono);font-size:10px;color:var(--tx3)}
.mx-menu button.danger-txt{color:var(--danger)}

.role-block{display:flex;flex-direction:column;gap:6px}
.seg-rail{display:grid;grid-template-columns:repeat(4,1fr);gap:2px;padding:3px;border-radius:10px;background:var(--s1)}
.seg-rail button{
  min-height:28px;font-size:12px;font-weight:500;color:var(--tx3);
  background:transparent;border-radius:7px;padding:4px;
}
.seg-rail button:hover{color:var(--tx2);background:transparent}
.seg-rail button.on{background:var(--elev);color:var(--text);font-weight:600;box-shadow:0 1px 3px rgba(0,0,0,.22)}
.role-hint{font-size:11.5px;color:var(--tx3);padding-left:2px}
.field-lbl{display:flex;align-items:center;justify-content:space-between;font-size:11.5px;font-weight:500;color:var(--tx3);margin-bottom:6px}
.chip-row{display:flex;flex-wrap:wrap;gap:6px}
.chip-row button{
  min-height:28px;font-size:12px;font-weight:500;padding:0 12px;border-radius:99px;
  background:var(--s1);color:var(--tx2);text-transform:capitalize;
}
.chip-row button.on{background:var(--tint);color:var(--pri);font-weight:600}
.tog-list{display:flex;flex-direction:column;border-top:1px solid var(--line)}
.tog-row{
  display:flex;align-items:center;justify-content:space-between;gap:12px;
  padding:9px 0;border-bottom:1px solid var(--line);cursor:pointer;
}
.tog-row.dis{opacity:.48;cursor:default}
.tog-row .ct{display:flex;flex-direction:column;min-width:0;flex:1}
.tog-row .ct span{font-size:12.5px;color:var(--text)}
.tog-row .ct small{font-size:11px;color:var(--tx3)}
.refdna{display:flex;flex-direction:column;gap:8px;padding:10px 0;border-bottom:1px solid var(--line)}
.refdna textarea{font-size:12px;line-height:1.48;min-height:92px}
.refacts{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.budget{margin-top:4px;padding-top:12px;border-top:1px solid var(--line);display:flex;flex-direction:column;gap:7px}
.budget-bar{height:4px;border-radius:99px;background:var(--s1);display:flex;overflow:hidden;position:relative}
.budget-bar .seg{height:100%}
.budget-bar .cap{position:absolute;top:-1px;bottom:-1px;width:1.5px;background:var(--text);opacity:.55}
.budget-bar.over{background:color-mix(in srgb,var(--danger) 25%,transparent)}
.budget-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:11px;color:var(--tx3)}
.budget-meta code{font-family:var(--mono);font-size:10.5px;color:var(--tx2)}
.legend{display:inline-flex;align-items:center;gap:10px;flex-wrap:wrap}
.legend i{display:inline-block;width:6px;height:6px;border-radius:50%;margin-right:4px;vertical-align:1px}

/* === CARD VIEW === */
.hero{
  display:flex;align-items:center;gap:14px;padding-bottom:12px;
  border-bottom:1px solid var(--line);
}
.hero-pic{
  width:56px;height:72px;flex:none;border-radius:12px;overflow:hidden;
  background:linear-gradient(155deg,color-mix(in srgb,var(--pri) 70%,#412740),#202438);
  display:grid;place-items:center;font:700 24px var(--serif);color:rgba(255,255,255,.94);
  cursor:pointer;position:relative;
}
.hero-pic img{width:100%;height:100%;object-fit:cover;object-position:center top;display:block}
.hero-meta{flex:1;min-width:0}
.hero-meta b{display:block;font:600 21px/1.15 var(--serif);overflow-wrap:anywhere}
.hero-tags{font-size:12px;color:var(--tx3);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hero-tok{margin-top:3px;font-family:var(--mono);font-size:10.5px;color:var(--tx2)}
.hero-acts{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:6px}
.hero-acts button{font-size:11.5px}
.portrait-bar{display:flex;flex-direction:column;gap:8px;padding:8px 0 12px;border-bottom:1px solid var(--line)}
.portrait-bar .rw{display:flex;gap:6px;align-items:center;flex-wrap:wrap}

.report{display:flex;flex-direction:column;gap:8px;padding-bottom:10px;border-bottom:1px solid var(--line)}
.rep-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.issue{
  display:flex;gap:10px;align-items:center;padding:8px 0;
  border-top:1px solid var(--line);font-size:12.5px;
}
.issue::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--amber);flex:none}
.issue div{flex:1;min-width:0;color:var(--tx2)}
.issue b{color:var(--text);font-weight:600;margin-right:6px}
.issue button{font-size:11.5px;color:var(--amber);background:transparent;padding:2px 4px;min-height:0;font-weight:600}

.tabs{
  display:flex;gap:4px;overflow-x:auto;flex:none;padding:8px 14px;
  border-bottom:1px solid var(--line);background:var(--bg);
}
.tabs button{
  flex:0 0 auto;min-height:28px;height:28px;font-size:12px;font-weight:500;
  padding:0 11px;border-radius:99px;background:transparent;color:var(--tx3);
}
.tabs button:hover{color:var(--tx2);background:var(--s1)}
.tabs button.on{background:var(--tint);color:var(--pri);font-weight:600}

.sec{display:flex;flex-direction:column}
.fw{
  display:flex;flex-direction:column;gap:8px;padding:12px 0;
  border-bottom:1px solid var(--line);
}
.fw:last-child{border-bottom:0}
.fh{display:flex;align-items:center;gap:8px}
.fh .fl{flex:1;min-width:0;font-size:12.5px;font-weight:600;color:var(--text)}
.fh .tk{font-family:var(--mono);font-size:10.5px;color:var(--tx3);white-space:nowrap}
.rw{display:flex;gap:6px;align-items:center}

/* === TEST SANDBOX === */
.test-bar{
  flex:none;display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding:9px 18px;border-bottom:1px solid var(--line);font-size:11.5px;color:var(--tx3);
}
.test-bar b{color:var(--tx2);font-weight:600}
.test-bar .tacts{display:flex;gap:12px;align-items:center}
.test-bar button{font-size:11.5px;min-height:0;padding:0;background:transparent;color:var(--tx2)}
.test-bar button:hover{color:var(--pri);background:transparent}
.rp-speaker{display:flex;align-items:center;gap:8px;margin-bottom:4px;font-size:12px;font-weight:600;color:var(--tx2)}
.rp-speaker .sp{
  width:20px;height:20px;border-radius:6px;overflow:hidden;
  background:linear-gradient(150deg,color-mix(in srgb,var(--pri) 70%,#412740),#202438);
  display:grid;place-items:center;font:700 10px var(--serif);color:#fff;flex:none;
}
.rp-speaker .sp img{width:100%;height:100%;object-fit:cover;object-position:center top;display:block}
.rp-prose{font-family:var(--serif);font-size:14.5px;line-height:1.65;color:var(--text)}

/* === SETTINGS & THEME PICKER === */
.set-head{display:flex;align-items:baseline;justify-content:space-between;padding-bottom:10px;border-bottom:1px solid var(--line)}
.set-head h2{margin:0;font-size:17px;font-weight:600;letter-spacing:-.015em}
.set-head small{font-size:11px;color:var(--tx3)}
.set-group{display:flex;flex-direction:column;gap:4px;padding-bottom:14px;border-bottom:1px solid var(--line)}
.set-group:last-child{border-bottom:0;padding-bottom:0}
.set-lbl{font-size:11px;font-weight:600;color:var(--tx3);text-transform:uppercase;letter-spacing:.04em;margin-bottom:4px}
.theme-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(108px,1fr));gap:8px}
.theme-card{
  display:flex;align-items:center;gap:8px;padding:8px 10px;min-height:44px;
  border-radius:11px;background:var(--s1);border:1.5px solid transparent;text-align:left;
}
.theme-card:hover:not(:disabled){background:var(--s2)}
.theme-card.on{background:var(--tint);border-color:var(--pri)}
.theme-card i{
  width:22px;height:22px;border-radius:50%;flex:none;display:block;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.18),0 1px 3px rgba(0,0,0,.22);
}
.theme-card div{min-width:0;display:flex;flex-direction:column}
.theme-card b{font-size:12px;font-weight:600;color:var(--text);line-height:1.2}
.theme-card small{font-size:10px;color:var(--tx3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

label.f{display:flex;flex-direction:column;gap:5px;color:var(--tx2);font-size:12px;padding:6px 0}
.set-row-2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.preset{padding:10px 0;border-bottom:1px solid var(--line);display:flex;flex-direction:column;gap:8px}
.preset:last-child{border-bottom:0}

/* === SUB-VIEWS & LISTS === */
h2{margin:6px 0 2px;font:600 17px var(--serif);color:var(--text)}
h2:first-child{margin-top:0}
.note,.total{color:var(--tx3);font-size:12px;line-height:1.45}
.list{display:flex;flex-direction:column}
.item{display:flex;gap:8px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)}
.item:last-child{border-bottom:0}
.item .main{flex:1;text-align:left;padding:6px 8px;background:transparent;display:flex;flex-direction:column;gap:2px;min-width:0;border-radius:8px}
.item .main:hover{background:var(--s1)}
.item .main small{color:var(--tx3);font-size:11px}
.item .main.cur{background:var(--tint);color:var(--text)}
.item .main span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}
.pickrow,.pickchk{
  display:flex;gap:10px;align-items:center;text-align:left;padding:8px 6px;width:100%;
  background:transparent;border-bottom:1px solid var(--line);border-radius:0;cursor:pointer;
}
.pickrow:hover,.pickchk:hover{background:var(--s1)}
.pickchk.dis{opacity:.48;cursor:default}
.avimg,.avfb{
  width:32px;height:32px;flex:none;border-radius:9px;object-fit:cover;object-position:center top;
  background:var(--tint);color:var(--pri);display:grid;place-items:center;font:700 14px var(--serif);
}
.pickname{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px}
.pickrole{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--tx3)}
.pickrole select{flex:1;padding:6px 10px;font-size:12.5px}
.chk{
  display:flex;gap:10px;align-items:flex-start;padding:8px 0;
  border-bottom:1px solid var(--line);cursor:pointer;
}
.chk:last-child{border-bottom:0}
.chk .ct{display:flex;flex-direction:column;min-width:0;flex:1}
.chk .ct span,.chk .ct b{font-size:12.5px;color:var(--text);font-weight:500}
.chk .ct small{font-size:11px;color:var(--tx3);overflow-wrap:anywhere}
.tile{
  display:flex;gap:12px;align-items:center;text-align:left;padding:11px 8px;
  border-radius:0;background:transparent;border-bottom:1px solid var(--line);
}
.tile:hover{background:var(--s1)}
.tile svg{width:19px;height:19px;color:var(--pri)}
.tile b{display:block;font-size:13px;font-weight:600}
.tile small{display:block;color:var(--tx3);font-size:11.5px}

/* === FOOTERS === */
.foot{
  flex:none;display:flex;align-items:center;gap:6px;
  padding:10px 16px 12px;border-top:1px solid var(--line);background:var(--bg);
}
.foot button.primary{margin-left:auto;padding:0 16px;min-height:32px;font-size:12.5px}

/* === ⌘K COMMAND & DRAFT HUB === */
.hub-back{
  position:absolute;inset:0;z-index:30;background:var(--scrim);backdrop-filter:blur(8px);
  display:flex;align-items:flex-start;justify-content:center;padding:42px 14px 14px;
}
.hub{
  width:100%;max-width:400px;max-height:calc(100% - 20px);overflow-y:auto;
  border-radius:16px;background:var(--elev);
  box-shadow:0 28px 70px rgba(0,0,0,.5),0 0 0 1px var(--line-strong);
}
.hub-search{
  display:flex;align-items:center;gap:10px;padding:11px 14px;
  border-bottom:1px solid var(--line);position:sticky;top:0;background:var(--elev);z-index:2;
}
.hub-search svg{width:15px;height:15px;color:var(--tx3);flex:none}
.hub-search input{flex:1;border:0;background:transparent;padding:2px 0;font-size:13px}
.hub-search input:focus{background:transparent;border:0}
.hub-search .esc{
  font-family:var(--mono);font-size:10px;color:var(--tx3);
  padding:2px 7px;min-height:0;border-radius:5px;background:var(--s1);
}
.hub-group{padding:7px 6px}
.hub-group+.hub-group{border-top:1px solid var(--line)}
.hub-lbl{font-size:10.5px;font-weight:600;color:var(--tx3);padding:3px 10px 5px}
.hrow{
  width:100%;background:transparent;border-radius:9px;padding:7px 10px;min-height:34px;
  display:flex;align-items:center;gap:10px;text-align:left;color:var(--text);
}
.hrow:hover,.hrow.sel{background:var(--s1)}
.hrow .hav{
  width:22px;height:22px;border-radius:6px;flex:none;display:grid;place-items:center;
  font:700 10.5px var(--serif);color:#fff;
}
.hrow span{flex:1;font-size:12.5px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hrow small{font-family:var(--mono);font-size:10px;color:var(--tx3);flex:none}

.toast{
  position:absolute;left:14px;right:14px;bottom:68px;z-index:40;
  padding:9px 13px;border-radius:11px;background:var(--elev);
  border:1px solid var(--pri);box-shadow:0 10px 30px rgba(0,0,0,.4);
  font-size:12.5px;color:var(--text);max-width:440px;margin:0 auto;
}
.toast.bad{border-color:var(--danger)}
@media (prefers-reduced-motion:reduce){.dots::after{animation:none;content:"..."}*{transition:none!important}}
`;

const svg = (d, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${d}</svg>`;
const ICONS = {
  chat: svg('<path d="M4 5h16v11H9l-5 4z"/>'),
  card: svg('<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="2.5"/><path d="M8.5 17c.8-4 6.2-4 7 0"/>'),
  test: svg('<path d="M7 4l12 8-12 8z"/>'),
  lib: svg('<path d="M4 4v16M9 4v16M14 5l5 14"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  gear: svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.42 1.09H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>'),
  chev: '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></svg>',
  search: svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),
};
const tile = (id, icon, title, text) => `<button class="tile" id="${id}"${id === "hist" ? " hidden" : ""}>${ICONS[icon]}<div><b>${title}</b><small>${text}</small></div></button>`;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const md = (s) => esc(s || "")
  .replace(/`([^`\n]+)`/g, "<code>$1</code>")
  .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
  .replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?:;]|$)/g, "$1<em>$2</em>");
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const fmtDate = (ts) => { try { return new Date(ts).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }); } catch { return ""; } };
const fmtRel = (ts) => {
  if (!ts) return "";
  const d = Math.max(0, Math.round((Date.now() - ts) / 60000));
  if (d < 2) return "now";
  if (d < 60) return `${d}m`;
  if (d < 1440) return `${Math.round(d / 60)}h`;
  return `${Math.round(d / 1440)}d`;
};

const loreToText = (arr) => (arr || []).map((e) => `${e.comment || "Entry"}\nKeys: ${(e.keys || []).join(", ")}\n${e.content || ""}`).join("\n---\n");
const textToLore = (t) => t.split(/\n-{3,}\n/).map((blk) => {
  const lines = blk.trim().split("\n");
  const comment = (lines.shift() || "").trim();
  let keys = [];
  if (lines.length && /^keys:/i.test(lines[0])) keys = lines.shift().replace(/^keys:/i, "").split(",").map((s) => s.trim()).filter(Boolean);
  return { comment, keys, content: lines.join("\n").trim() };
}).filter((e) => e.content);

// ---- card file readers: PNG (tEXt / zTXt / iTXt), CHARX (zip with card.json), JSON ----
async function inflate(bytes, fmt) {
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream(fmt));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}
function decodeCardPayload(raw) {
  raw = raw.trim();
  try { return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(raw), (c) => c.charCodeAt(0)))); } catch {}
  return JSON.parse(raw);
}
async function pngCardJson(buf) {
  const u = new Uint8Array(buf), dv = new DataView(buf);
  const latin = new TextDecoder("latin1"), utf8 = new TextDecoder();
  const found = {}, chunks = [];
  let p = 8;
  while (p + 8 <= u.length) {
    const len = dv.getUint32(p);
    const type = String.fromCharCode(u[p + 4], u[p + 5], u[p + 6], u[p + 7]);
    if (!chunks.includes(type)) chunks.push(type);
    const data = u.subarray(p + 8, p + 8 + len);
    try {
      if (type === "tEXt") {
        const z = data.indexOf(0);
        if (z > 0) found[latin.decode(data.subarray(0, z))] = latin.decode(data.subarray(z + 1));
      } else if (type === "zTXt") {
        const z = data.indexOf(0);
        if (z > 0) found[latin.decode(data.subarray(0, z))] = latin.decode(await inflate(data.subarray(z + 2), "deflate"));
      } else if (type === "iTXt") {
        const z = data.indexOf(0);
        if (z > 0) {
          const compressed = data[z + 1] === 1;
          let q = z + 3;
          q = data.indexOf(0, q) + 1;
          q = data.indexOf(0, q) + 1;
          const body = data.subarray(q);
          found[latin.decode(data.subarray(0, z))] = compressed ? utf8.decode(await inflate(body, "deflate")) : utf8.decode(body);
        }
      }
    } catch {}
    if (type === "IEND") break;
    p += 12 + len;
  }
  const raw = found.ccv3 || found.chara;
  if (!raw) return { error: `This PNG has no embedded character data (it contains: ${chunks.join(", ") || "nothing readable"}).` };
  try { return { json: decodeCardPayload(raw) }; } catch { return { error: "The character data inside this PNG could not be decoded." }; }
}
async function zipEntry(buf, wanted) {
  const u = new Uint8Array(buf), dv = new DataView(buf);
  let e = u.length - 22;
  while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) return null;
  const n = dv.getUint16(e + 10, true);
  let p = dv.getUint32(e + 16, true);
  for (let i = 0; i < n; i++) {
    if (dv.getUint32(p, true) !== 0x02014b50) break;
    const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true);
    const nlen = dv.getUint16(p + 28, true), xlen = dv.getUint16(p + 30, true), clen = dv.getUint16(p + 32, true), lho = dv.getUint32(p + 42, true);
    const name = new TextDecoder().decode(u.subarray(p + 46, p + 46 + nlen));
    if (name === wanted) {
      const start = lho + 30 + dv.getUint16(lho + 26, true) + dv.getUint16(lho + 28, true);
      const data = u.subarray(start, start + csize);
      return method === 0 ? data : await inflate(data, "deflate-raw");
    }
    p += 46 + nlen + xlen + clen;
  }
  return null;
}
const unwrapCard = (j) => (j && typeof j === "object" && j.data && typeof j.data === "object" ? j.data : j);

const PARTS = ["Identity", "Looks", "Personality", "Speech", "Backstory", "Scenario", "Opening"];
const hideSug = (t) => (t || "").replace(/\n?[ \t]*\b(Done|Suggestions):[^\n]*/gi, "").trimEnd();
function splitSug(text) {
  text = text || "";
  const m = /^[ \t]*Suggestions:[ \t]*([^\n]+)/im.exec(text);
  const chips = m ? m[1].split("|").map((x) => x.trim().replace(/^[-*\d.\s]+/, "")).filter(Boolean).slice(0, 5) : [];
  const done = /^[ \t]*Done:[ \t]*([^\n]+)/im.exec(text);
  return { body: hideSug(text), chips, done: done ? done[1].toLowerCase() : null };
}

// ---- attachments: downscale photos, read text files ----
const toB64 = (dataUrl) => dataUrl.slice(dataUrl.indexOf(",") + 1);
async function imageToJpeg(file, maxSide, quality) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error("This image format can't be read here.")); i.src = url; });
    const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.max(1, Math.round(img.naturalWidth * scale)), h = Math.max(1, Math.round(img.naturalHeight * scale));
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.drawImage(img, 0, 0, w, h);
    return c.toDataURL("image/jpeg", quality);
  } finally { URL.revokeObjectURL(url); }
}
async function prepareImage(file) {
  let full = await imageToJpeg(file, 1280, 0.82);
  if (full.length > 1200000) full = await imageToJpeg(file, 1024, 0.7);
  const thumb = await imageToJpeg(file, 120, 0.6);
  return { kind: "image", mime: "image/jpeg", data: toB64(full), thumb };
}
async function prepareAttachment(file) {
  const name = file.name || "file";
  const buf = await file.arrayBuffer();
  const u = new Uint8Array(buf);
  const isPng = u[0] === 0x89 && u[1] === 0x50 && u[2] === 0x4e && u[3] === 0x47;
  if (isPng) {
    try { const r = await pngCardJson(buf); if (r.json) return textAtt(`${name} (card data)`, JSON.stringify(unwrapCard(r.json), null, 2)); } catch {}
  }
  if (u[0] === 0x50 && u[1] === 0x4b) {
    const entry = await zipEntry(buf, "card.json");
    if (!entry) throw new Error("That archive has no card.json inside.");
    return textAtt(`${name} (card data)`, new TextDecoder().decode(entry));
  }
  if (file.type.startsWith("image/") || isPng || (u[0] === 0xff && u[1] === 0xd8)) return { name, ...(await prepareImage(file)) };
  if (u[0] === 0x25 && u[1] === 0x50 && u[2] === 0x44 && u[3] === 0x46) throw new Error("PDF files aren't supported yet. Copy the text, or attach screenshots of the pages.");
  const text = new TextDecoder().decode(u);
  if (text.slice(0, 2000).includes("\u0000")) throw new Error("This file type isn't supported. Use photos, or text files like .txt, .md or .json.");
  return textAtt(name, text);
}
function textAtt(name, text) {
  const truncated = text.length > 60000;
  return { name, kind: "text", text: truncated ? text.slice(0, 60000) : text, truncated };
}

const SCREENS = ["chat", "pick", "set", "card", "drafts", "import", "hist", "test", "lib", "review", "npc", "refs"];
const REF_ROLES = [
  ["blend", "Blend", "Remixes personality and voice without copying facts."],
  ["style", "Style", "Borrows formatting, prose rhythm, and pacing only."],
  ["world", "World", "Shares setting, factions, and supporting cast."],
  ["contrast", "Contrast", "Builds an intentional foil or rival dynamic."],
];
const REF_ASPECTS = ["looks", "psychology", "voice", "scenario", "structure", "world"];

const THEME_STORAGE_KEY = "cardforge.theme";
function readLocalTheme() {
  try { const v = localStorage.getItem(THEME_STORAGE_KEY); return THEME_IDS.has(v) ? v : "auto"; } catch { return "auto"; }
}
function writeLocalTheme(t) {
  try { localStorage.setItem(THEME_STORAGE_KEY, THEME_IDS.has(t) ? t : "auto"); } catch {}
}

export function setup(ctx) {
  const host = document.createElement("div");
  const root = host.attachShadow({ mode: "open" });

  let tab = null;
  try {
    if (typeof ctx.ui?.registerDrawerTab === "function") {
      tab = ctx.ui.registerDrawerTab({
        id: "forge", title: "Card Forge", shortName: "Forge", description: "Build or revise a character card by chatting",
        keywords: ["character", "card", "builder", "lorebook"], headerTitle: "Card Forge", iconSvg: ICON,
      });
    }
  } catch (err) { console.warn("[cardforge] drawer tab unavailable, using floating panel", err); tab = null; }
  const docked = !!tab;

  root.innerHTML = `<style>${CSS}</style>
  <div class="app" id="app" data-theme="${readLocalTheme()}">
    <header class="top">
      <button class="draft-btn" id="openHub" title="Switch draft or search commands (⌘K)" aria-label="Switch draft or open menu">
        <span class="slot" id="slot" aria-hidden="true">?</span>
        <span class="draft-name" id="hname">New character</span>
        ${ICONS.chev}
      </button>

      <nav class="tabnav" id="tabNav" aria-label="Workspace">
        <button class="tabbtn on" id="nav_chat">Write</button>
        <button class="tabbtn" id="nav_refs">Refs<span class="cnt" id="refcnt" hidden></span></button>
        <button class="tabbtn" id="nav_card">Card<span class="dot"></span></button>
        <button class="tabbtn" id="nav_test">Test</button>
      </nav>

      <div class="top-acts">
        <button class="icon-btn" id="gear" title="Settings (⌘,)" aria-label="Settings">${ICONS.gear}</button>
        <button class="ghost close-btn" id="close" ${docked ? "hidden" : ""}>Close</button>
      </div>
    </header>

    <main id="chat">
      <div class="log" id="log"></div>
      <div class="err" id="err" hidden></div>
      <div class="dock">
        <div class="cta" id="ctabar" hidden><select id="preset" hidden></select><button class="primary" id="finalize">Plan card</button></div>
        <div class="tray" id="tray" hidden></div>
        <div class="composer">
          <button class="comp-avs" id="refstrip" hidden title="Manage active references" aria-label="Manage active references"></button>
          <button class="attach" id="attach" title="Attach photos or files" aria-label="Attach photos or files">+</button>
          <textarea id="input" rows="1" placeholder="Describe your idea..."></textarea>
          <button class="primary send-btn" id="send" aria-label="Send">&uarr;</button>
        </div>
        <input type="file" id="filein" multiple hidden>
      </div>
    </main>

    <main id="refsview" hidden>
      <div class="pane" id="refspane"></div>
      <input type="file" id="reffile" hidden>
      <div class="foot"><button class="ghost" id="refsback">Back</button><button class="primary" id="refschat">Back to write</button></div>
    </main>

    <main id="cardview" hidden>
      <div class="tabs" id="tabs"></div>
      <div class="pane" id="fields"></div>
      <div class="foot" id="cfoot"><button class="ghost" id="dl">Download</button><button class="ghost" id="histbtn" hidden>History</button><button class="primary" id="save">Save</button></div>
    </main>

    <main id="testview" hidden>
      <div class="test-bar">
        <span><b>Test chat</b> &middot; In-character sandbox</span>
        <div class="tacts"><button id="trestart">Restart</button><button id="stress" style="color:var(--pri);font-weight:600">Stress test</button></div>
      </div>
      <div class="log" id="tlog"></div>
      <div class="dock">
        <div class="composer">
          <textarea id="tin" rows="1" placeholder="Say something to the character..."></textarea>
          <button class="primary send-btn" id="tsend" aria-label="Send">&uarr;</button>
        </div>
      </div>
    </main>

    <main id="setview" hidden>
      <div class="pane" id="setfields"></div>
      <div class="foot"><button class="ghost" id="setback">Cancel</button><button class="ghost" id="setreset">Reset prompts</button><button class="primary" id="setsave">Save</button></div>
    </main>

    <main id="pickview" hidden>
      <div class="pane">
        <h2 id="picktitle">Revise an existing character</h2>
        <input id="q" placeholder="Search characters...">
        <div class="pickrole" id="pickrolebox" hidden><span>Role:</span><select id="pickrole">${REF_ROLES.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></div>
        <div class="list" id="plist"></div>
      </div>
      <div class="foot"><button class="ghost" id="pickback">Back</button><button class="primary" id="pickgo" hidden>Add selected</button></div>
    </main>

    <main id="draftsview" hidden>
      <div class="pane"><h2>Your drafts</h2><div class="list" id="dlist"></div></div>
      <div class="foot"><button class="ghost" id="draftsback">Back</button><button class="primary" id="draftnew">New draft</button></div>
    </main>

    <main id="importview" hidden>
      <div class="pane">
        <h2>Import a card</h2>
        <div class="note">Upload a card file (PNG, JSON or .charx) or a text file, or paste a character description. The card opens in the editor, and you can keep refining it by chatting.</div>
        <input type="file" id="file">
        <h2>Or paste text</h2>
        <textarea id="paste" rows="9" placeholder="Paste a character description, bio, or notes..."></textarea>
      </div>
      <div class="foot"><button class="ghost" id="impback">Back</button><button class="primary" id="impgo">Convert text to card</button></div>
    </main>

    <main id="histview" hidden>
      <div class="pane">
        <h2>Previous versions</h2>
        <div class="note">Each update saves the version it replaced. Restoring also saves the current version first.</div>
        <div class="list" id="hlist"></div>
      </div>
      <div class="foot"><button class="ghost" id="histback">Back</button></div>
    </main>

    <main id="libview" hidden>
      <div class="pane">
        ${tile("drafts", "card", "Your drafts", "Pick up where you left off")}
        ${tile("pick", "chat", "Revise a character", "Improve one you already have")}
        ${tile("imp", "plus", "Import a card", "PNG, JSON, .charx or pasted text")}
        ${tile("refs", "card", "Character references", "Blend, contrast, or borrow style from existing cards")}
        ${tile("npcs", "plus", "NPCs", "Make side characters for the story")}
        ${tile("review", "test", "Review a real chat", "Find where the character drifted and fix the card")}
        ${tile("hist", "lib", "Version history", "Restore an earlier version")}
      </div>
    </main>

    <main id="reviewview" hidden><div class="pane" id="reviewpane"></div><div class="foot"><button class="ghost" id="revback">Back</button></div></main>
    <main id="npcview" hidden><div class="pane" id="npcpane"></div><div class="foot"><button class="ghost" id="npcback">Back</button></div></main>

    <!-- ⌘K Command & Draft Hub -->
    <div class="hub-back" id="hubBack" hidden>
      <div class="hub" id="hubDialog" role="dialog" aria-modal="true" aria-label="Quick switcher">
        <div class="hub-search">
          ${ICONS.search}
          <input id="hubQ" placeholder="Jump to draft, character, or action..." autocomplete="off">
          <button class="esc" id="closeHub" type="button">esc</button>
        </div>
        <div id="hubBody"></div>
      </div>
    </div>
  </div>`;

  let fab = null;
  if (docked) { tab.root.style.height = "100%"; tab.root.appendChild(host); }
  else {
    host.style.cssText = "position:fixed;right:0;bottom:0;width:min(440px,100vw);height:min(700px,100dvh);z-index:2147483001;display:none;background:var(--lumiverse-bg,#13161b);border:1px solid var(--lumiverse-border,#333);border-radius:14px 14px 0 0;overflow:hidden";
    fab = document.createElement("button");
    fab.textContent = "Card Forge";
    fab.style.cssText = "position:fixed;right:14px;bottom:14px;z-index:2147483000;padding:10px 14px;border-radius:999px;cursor:pointer";
    document.body.append(host, fab);
  }
  const $ = (id) => root.getElementById(id);

  let pending = [], messages = [], busy = false, busyKind = "", live = { text: "", reasoning: "" }, card = null, editing = null,
      screen = "chat", lastMain = "chat", cfg = null, errorRaw = "", errorText = "", characters = null, drafts = [], currentDraft = "", presets = [], activePreset = "",
      backups = null, presetBlocks = null, presetTimer = 0, testMsgs = [], testBusy = false, testLive = { text: "", reasoning: "" }, tokenTimer = 0;
  let savedTheme = readLocalTheme(), previewTheme = savedTheme;
  const thinkOpen = {}, prevVals = {}, fieldBusy = {};
  const picked = new Set();
  const refPick = new Set();
  const refBusy = {};
  const refDna = {}; // `${draft}:${refId}` -> { open, loaded, loading, text, dnaAt }
  let refs = [], refCap = 4000, refInterviewCap = 1500, refPreview = null, refNoteTimer = 0, refAddOpen = false, refSrcOpen = false, refMenuOpen = false, selectedRefId = "", refPasteName = "", refPasteText = "", pickMode = "edit";
  let pickedFor = "", voices = null, stage = "", report = null, checking = false, npcs = null, npcTimer = 0, npcIdea = "", npcChat = "", portrait = null, portraitFor = "", portraitWish = "", painting = false, portraitOpen = false, chats = null, chatsError = "", chosenChat = null, reviewStatus = "", fixing = null, fixedKeys = [], stressRows = null, savedId = null, cardDirty = false, cardDraft = "", syncTimer = 0, activeTab = "Basics";

  const applyTheme = (t) => {
    const next = THEME_IDS.has(t) ? t : "auto";
    previewTheme = next;
    $("app").setAttribute("data-theme", next);
  };
  const commitTheme = (t) => {
    const next = THEME_IDS.has(t) ? t : "auto";
    savedTheme = next;
    writeLocalTheme(next);
    applyTheme(next);
  };

  const mkBtn = (label, fn, cls) => { const b = el("button", cls || "", label); b.type = "button"; b.onclick = fn; return b; };
  function avatarEl(name, url, cls = "avimg", fbCls = "avfb") {
    const ch = (name || "?").trim().charAt(0).toUpperCase() || "?";
    if (!url) return el("span", fbCls, ch);
    const im = document.createElement("img");
    im.className = cls; im.src = url; im.alt = ""; im.loading = "lazy"; im.decoding = "async";
    im.onerror = () => { if (fbCls) im.replaceWith(el("span", fbCls, ch)); else im.remove(); };
    return im;
  }
  const send = (m) => ctx.sendToBackend(m);

  function toast(text, bad) {
    root.querySelector(".toast")?.remove();
    const t = el("div", "toast" + (bad ? " bad" : ""), text);
    $("app").appendChild(t);
    clearTimeout(toast.t);
    toast.t = setTimeout(() => t.remove(), 6500);
  }

  function armBtn(label, fn, cls, warn) {
    let timer = 0;
    const b = mkBtn(label, () => {
      if (timer) { clearTimeout(timer); timer = 0; fn(); return; }
      b.textContent = warn || `Tap again to ${label.toLowerCase()}`;
      timer = setTimeout(() => { timer = 0; b.textContent = label; }, 3000);
    }, cls);
    return b;
  }
  function flushCard() {
    clearTimeout(syncTimer);
    if (!cardDirty) return;
    cardDirty = false;
    const edited = readCard();
    if (cardDraft === currentDraft) card = edited;
    send({ type: "update_card", card: edited, draft: cardDraft });
  }
  function markDirty() {
    cardDirty = true;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(flushCard, 500);
  }
  const nearEnd = (log) => log.scrollHeight - log.scrollTop - log.clientHeight < 90;

  function show(name) {
    if (screen === "card" && name !== "card") flushCard();
    if (screen === "set" && name !== "set" && previewTheme !== savedTheme) applyTheme(savedTheme);
    refMenuOpen = false;
    screen = name;
    if (["chat", "refs", "card", "test"].includes(name)) lastMain = name;
    for (const s of SCREENS) $(s === "chat" ? "chat" : s + "view").hidden = s !== name;
    for (const k of ["chat", "refs", "card", "test"]) $("nav_" + k).classList.toggle("on", k === name);
    $("gear").classList.toggle("on", name === "set");
  }

  // ---------- ⌘K command & draft hub ----------
  function closeHub() { $("hubBack").hidden = true; }
  function openHub() {
    $("hubBack").hidden = false;
    $("hubQ").value = "";
    renderHub();
    send({ type: "list_drafts" });
    setTimeout(() => $("hubQ").focus(), 20);
  }
  function hubActions() {
    const acts = [
      { label: "New character", key: "N", run: () => { errorText = ""; closeHub(); show("chat"); send({ type: "new_draft" }); toast("Started a new draft."); } },
      { label: "Manage all drafts", key: "D", run: () => { closeHub(); renderDrafts(); show("drafts"); send({ type: "list_drafts" }); } },
      { label: "Revise from library", key: "L", run: () => { closeHub(); openEditPicker(); } },
      { label: "Import card (PNG / JSON / text)", key: "I", run: () => { closeHub(); show("import"); } },
      { label: "Character references", key: "F", run: () => { closeHub(); openRefs(); } },
      { label: "NPCs (side characters)", key: "", run: () => { closeHub(); openNpcs(); } },
      { label: "Review a real chat", key: "R", run: () => { closeHub(); openReview(); } },
    ];
    if (editing?.id || savedId) acts.push({ label: "Version history", key: "H", run: () => { closeHub(); openHistory(); } });
    acts.push({ label: "Settings & themes", key: "⌘,", run: () => { closeHub(); openSettings(); } });
    return acts;
  }
  function renderHub() {
    const body = $("hubBody");
    body.textContent = "";
    const q = $("hubQ").value.trim().toLowerCase();
    const sorted = [...drafts].sort((a, b) => (b.updated || 0) - (a.updated || 0))
      .filter((d) => !q || (d.title || "New character").toLowerCase().includes(q));
    if (sorted.length) {
      const grp = el("div", "hub-group");
      grp.appendChild(el("div", "hub-lbl", "Drafts"));
      sorted.slice(0, 8).forEach((d, idx) => {
        const title = d.title || "New character";
        const row = mkBtn("", () => {
          closeHub();
          if (d.id !== currentDraft) send({ type: "switch_draft", id: d.id });
          show("chat");
        }, "hrow" + (d.id === currentDraft ? " sel" : ""));
        const av = el("span", "hav", title.trim().charAt(0).toUpperCase() || "?");
        av.style.background = REF_COLORS[idx % REF_COLORS.length];
        row.append(av, el("span", "", title), el("small", "", d.id === currentDraft ? "now" : fmtRel(d.updated)));
        grp.appendChild(row);
      });
      body.appendChild(grp);
    }
    const acts = hubActions().filter((a) => !q || a.label.toLowerCase().includes(q));
    if (acts.length) {
      const grp = el("div", "hub-group");
      grp.appendChild(el("div", "hub-lbl", "Actions"));
      for (const a of acts) {
        const row = mkBtn("", a.run, "hrow");
        row.append(el("span", "", a.label), el("small", "", a.key));
        grp.appendChild(row);
      }
      body.appendChild(grp);
    }
    if (!sorted.length && !acts.length) {
      const empty = el("div", "hub-group");
      empty.appendChild(el("div", "hub-lbl", "No matches found."));
      body.appendChild(empty);
    }
  }

  function openEditPicker() {
    pickMode = "edit"; $("picktitle").textContent = "Revise an existing character";
    $("pickrolebox").hidden = true; $("pickgo").hidden = true;
    characters = null; $("q").value = ""; renderPicker(); show("pick");
    send({ type: "list_characters" });
  }
  function openReview() {
    chats = null; chatsError = ""; chosenChat = null; renderReview(); show("review");
    const id = editing?.id || savedId;
    if (id) send({ type: "list_chats", characterId: id });
  }
  function openHistory() {
    const id = editing?.id || savedId;
    if (!id) return;
    backups = null; renderHistory(); show("hist");
    send({ type: "list_backups", charId: id });
  }
  function openSettings() {
    renderSettings(); show("set"); send({ type: "get_settings" });
  }

  const writingLabel = () => (stage || "Writing the card") + (live.text ? ` (${live.text.length} characters)` : "");
  const voicesShown = () => !busy && voices?.draft === currentDraft && !!messages[messages.length - 1]?.brief;
  function write(voice) {
    errorText = errorRaw = ""; voices = null;
    send({ type: "finalize", presetId: $("preset").value, voice });
  }
  function prefill(text) { const i = $("input"); i.value = text; grow(i, 140); i.focus(); }

  // ---------- chat / write ----------
  function thinkBlock(key, text, open) {
    const d = el("details", "think");
    d.open = key in thinkOpen ? thinkOpen[key] : open;
    d.appendChild(el("summary", "", "Thinking"));
    d.appendChild(el("div", "tt", text));
    d.addEventListener("toggle", () => { thinkOpen[key] = d.open; });
    return d;
  }
  function copyText(t) { try { navigator.clipboard.writeText(t).then(() => toast("Copied.")); } catch { toast("Copy failed.", true); } }

  function updateHeaderIndicators() {
    const name = card?.name || editing?.name || "";
    $("hname").textContent = name || "New character";
    const slotPic = portrait || editing?.avatar || "";
    const slotEl = $("slot");
    if (slotPic) {
      slotEl.textContent = "";
      const si = document.createElement("img");
      si.src = slotPic; si.alt = ""; si.loading = "lazy";
      si.onerror = () => { slotEl.textContent = name ? name.charAt(0).toUpperCase() : "?"; };
      slotEl.appendChild(si);
    } else slotEl.textContent = name ? name.charAt(0).toUpperCase() : "?";

    const rc = $("refcnt");
    rc.hidden = !refs.length;
    rc.textContent = refs.length ? String(refs.length) : "";

    const hasOpenIssues = !!(report && report.draft === currentDraft && (report.issues || []).length);
    $("nav_card").classList.toggle("warn", !!card && hasOpenIssues);
    $("nav_card").classList.toggle("has", !!card && !hasOpenIssues);
    $("histbtn").hidden = !(editing?.id || savedId);
    $("hist").hidden = !(editing?.id || savedId);
  }

  function renderChat() {
    const log = $("log");
    const near = log.scrollHeight - log.scrollTop - log.clientHeight < 90;
    const prev = log.scrollTop;
    log.textContent = "";
    const typing = busy && ["reply", "finalize", "voices"].includes(busyKind);
    renderRefStrip();

    // Readiness rail lives cleanly INSIDE the Write pane — never collides with top tabs
    const done = [...messages].reverse().map((m) => m.role === "assistant" ? splitSug(m.content).done : null).find((x) => x !== null);
    if (messages.length || done !== undefined) {
      const wp = el("div", "write-progress");
      const sl = el("div", "status-line");
      const open = done !== undefined ? PARTS.filter((p) => !done.includes(p.toLowerCase())) : PARTS;
      const readyCount = done !== undefined ? PARTS.length - open.length : 0;
      const span = el("span");
      if (done !== undefined) {
        if (open.length) {
          span.append(el("b", "", `${readyCount} of ${PARTS.length} ready`), document.createTextNode(` \u00b7 ${open.slice(0, 2).join(" & ")}${open.length > 2 ? ` +${open.length - 2}` : ""} left`));
        } else {
          span.append(el("b", "", `All ${PARTS.length} ready`), document.createTextNode(" \u00b7 Ready to plan"));
        }
      } else {
        span.append(el("b", "", editing ? (editing.imported ? "Imported" : "Revising") : card ? "Card ready" : "Draft"),
          document.createTextNode(" \u00b7 Chat to flesh out the character"));
      }
      const ctaLabel = card && !messages[messages.length - 1]?.brief ? "Open card \u2192"
        : messages[messages.length - 1]?.brief ? (voicesShown() && voices.list.length ? "Write card \u2192" : "Write card \u2192")
        : editing ? "Plan changes \u2192" : "Plan card \u2192";
      const jump = mkBtn(ctaLabel, () => {
        if (card && !messages[messages.length - 1]?.brief) { flushCard(); renderCard(); show("card"); }
        else $("finalize").click();
      }, "link");
      jump.disabled = busy || (!messages.length && !card);
      sl.append(span, jump);
      wp.appendChild(sl);

      if (done !== undefined) {
        const rail = el("div", "progress-rail");
        for (const p of PARTS) {
          const isDone = done.includes(p.toLowerCase());
          const b = mkBtn("", () => {
            if (!isDone) prefill(`Let's work on the ${p.toLowerCase()}.`);
          }, isDone ? "done" : "");
          b.title = isDone ? `${p}: ready` : `Work on ${p}`;
          b.setAttribute("aria-label", b.title);
          rail.appendChild(b);
        }
        wp.appendChild(rail);
      }
      log.appendChild(wp);
    }

    if (!messages.length && !typing) {
      const h = el("div", "hint");
      h.appendChild(el("div", "blank", editing ? editing.name.charAt(0).toUpperCase() : "?"));
      h.appendChild(el("b", "", editing ? (editing.imported ? `Imported "${editing.name}"` : `Revising "${editing.name}"`) : "Describe your character"));
      h.appendChild(el("div", "desc", editing
        ? "Tell me what to change, or ask for ideas to improve it. When you're done, generate the updated card."
        : "Even one sentence is enough. I'll ask questions until it's ready, then build the card."));
      const starters = el("div", "starters");
      for (const t of editing ? ["Suggest what to improve", "Make the first message stronger", "Give the personality more depth"]
        : ["A rival who secretly respects me", "A grumpy innkeeper with a hidden past", "Surprise me with three concepts"])
        starters.appendChild(mkBtn(t, () => prefill(t)));
      if (!refs.length) starters.appendChild(mkBtn("Start from character references\u2026", () => openRefs()));
      h.appendChild(starters);
      log.appendChild(h);
    }
    messages.forEach((m, i) => {
      const last = i === messages.length - 1;
      const row = el("div", "row " + m.role);
      if (m.role === "assistant" && m.reasoning) row.appendChild(thinkBlock("m" + i, m.reasoning, false));
      if ((m.attachments || []).length) {
        const at = el("div", "atts");
        for (const a of m.attachments) {
          if (a.kind === "image" && a.thumb) { const im = document.createElement("img"); im.className = "thumb"; im.src = a.thumb; im.alt = a.name; at.appendChild(im); }
          else at.appendChild(el("span", "fchip", a.name + (a.truncated ? " (shortened)" : "")));
        }
        row.appendChild(at);
      }
      const b = el("div", "bubble " + m.role + (m.brief ? " plan" : ""));
      const sp = m.role === "assistant" ? splitSug(m.content) : { body: m.content, chips: [] };
      b.innerHTML = md(sp.body);
      if (sp.body || !(m.attachments || []).length) row.appendChild(b);
      if (!busy) {
        const acts = el("div", "acts");
        if (m.role === "user") {
          const edit = () => { $("input").value = m.content; send({ type: "truncate", index: i }); $("input").focus(); };
          acts.appendChild(last ? mkBtn("Edit", edit) : armBtn("Edit", edit, "", "Tap again (removes later)"));
          if (last) acts.appendChild(mkBtn("Retry", () => send({ type: "retry" })));
        } else {
          acts.appendChild(mkBtn("Copy", () => copyText(sp.body)));
          if (last) {
            acts.appendChild(mkBtn("Retry", () => send({ type: "retry" })));
            if (m.swipes > 1) {
              const p = mkBtn("\u2039", () => send({ type: "swipe", dir: -1 })); p.disabled = m.swipe <= 0;
              const n = mkBtn("\u203a", () => send({ type: "swipe", dir: 1 })); n.disabled = m.swipe >= m.swipes - 1;
              acts.append(p, el("span", "sw", `${m.swipe + 1} / ${m.swipes}`), n);
            }
          }
        }
        acts.appendChild(armBtn(last && m.role === "assistant" && m.swipes > 1 ? "Delete version" : "Delete", () => send({ type: "delete_message", index: i })));
        row.appendChild(acts);
        if (last && m.role === "assistant" && sp.chips.length) {
          const key = `${currentDraft}:${i}:${m.content}`;
          if (key !== pickedFor) { picked.clear(); pickedFor = key; }
          const chips = el("div", "chips");
          const go = mkBtn("", sendInput, "go");
          const label = () => { go.hidden = !picked.size; go.textContent = `Send ${picked.size} selected`; };
          for (const c of sp.chips) {
            const chip = mkBtn("", () => { picked.has(c) ? picked.delete(c) : picked.add(c); paint(); label(); });
            const paint = () => { chip.textContent = c; chip.classList.toggle("on", picked.has(c)); chip.setAttribute("aria-pressed", String(picked.has(c))); };
            paint(); chips.appendChild(chip);
          }
          label(); chips.appendChild(go);
          row.appendChild(chips);
        }
        if (last && m.brief) row.appendChild(el("div", "note", "Review the plan above. Type any tweaks, or tap Write the card."));
      }
      log.appendChild(row);
    });
    if (typing) {
      const row = el("div", "row assistant");
      if ((busyKind === "reply" || busyKind === "finalize") && live.reasoning) { const t = thinkBlock("live", live.reasoning, !live.text); t.lastChild.id = "livethink"; row.appendChild(t); }
      const b = el("div", "bubble assistant");
      if (busyKind === "finalize") { b.textContent = writingLabel(); b.classList.add("dots"); }
      else if (busyKind === "voices") { b.textContent = "Writing voice samples"; b.classList.add("dots"); }
      else if (live.text) b.innerHTML = md(hideSug(live.text));
      else { b.textContent = live.reasoning ? "Thinking" : "Writing"; b.classList.add("dots"); }
      b.id = "livebubble";
      row.appendChild(b);
      log.appendChild(row);
    }
    if (voicesShown() && voices.list.length) {
      const box = el("div", "voices");
      box.appendChild(el("div", "note", "Pick how your character talks"));
      for (const v of voices.list) {
        const o = mkBtn("", () => write(`${v.label}: ${v.line}`));
        o.append(el("b", "", v.label), el("span", "", v.line));
        box.appendChild(o);
      }
      log.appendChild(box);
    }
    log.scrollTop = near ? log.scrollHeight : prev;

    const err = $("err");
    err.hidden = !errorText || busy;
    err.textContent = errorText;
    if (errorRaw) err.appendChild(mkBtn("Copy what the model wrote", () => copyText(errorRaw), "mini"));

    const sb = $("send");
    if (busy) { sb.textContent = "Stop"; sb.className = "stop send-btn"; sb.setAttribute("aria-label", "Stop"); }
    else { sb.innerHTML = "&uarr;"; sb.className = "primary send-btn"; sb.setAttribute("aria-label", "Send"); }

    const hasBrief = !!messages[messages.length - 1]?.brief;
    $("finalize").textContent = hasBrief ? (voicesShown() && voices.list.length ? "Skip voice & write" : "Write the card") : editing || card ? "Plan changes" : "Plan card";
    $("finalize").disabled = busy || messages.length === 0;

    const ps = $("preset");
    ps.hidden = !presets.length;
    ps.textContent = "";
    ps.appendChild(Object.assign(el("option", "", "Style: none"), { value: "" }));
    for (const p of presets) ps.appendChild(Object.assign(el("option", "", p.name), { value: p.id }));
    ps.value = presets.some((p) => p.id === activePreset) ? activePreset : "";
    $("ctabar").hidden = !(hasBrief || (presets.length && messages.length > 0));

    $("input").placeholder = (card?.name || editing?.name) ? `Answer or refine ${card?.name || editing?.name}...` : "Describe your idea...";
    $("impgo").textContent = busy && busyKind === "import" ? "Stop" : "Convert text to card";
    $("impgo").disabled = busy && busyKind !== "import";

    updateHeaderIndicators();
  }

  function updateLive() {
    const b = $("livebubble"), t = $("livethink");
    if (!b || (live.reasoning && !t)) { renderChat(); return; }
    const log = $("log"), near = nearEnd(log);
    if (t) t.textContent = live.reasoning;
    if (busyKind === "finalize") b.textContent = writingLabel();
    else if (live.text) { b.classList.remove("dots"); b.innerHTML = md(hideSug(live.text)); }
    else b.textContent = live.reasoning ? "Thinking" : "Writing";
    if (near) log.scrollTop = log.scrollHeight;
  }
  function updateTestLive() {
    const b = $("tlivebubble"), t = $("tlivethink");
    if (!b || (testLive.reasoning && !t)) { renderTest(); return; }
    const log = $("tlog"), near = nearEnd(log);
    if (t) t.textContent = testLive.reasoning;
    if (testLive.text) { b.classList.remove("dots"); b.innerHTML = md(testLive.text); }
    if (near) log.scrollTop = log.scrollHeight;
  }

  // ---------- card editor ----------
  const autosize = (t) => { t.style.height = "auto"; if (t.scrollHeight > 0) t.style.height = Math.min(t.scrollHeight + 2, 420) + "px"; };

  function readStrings() {
    const out = {};
    for (const e of root.querySelectorAll("[data-key]")) out[e.dataset.key] = e.value;
    return out;
  }
  function readCard() {
    const out = {};
    for (const [k, v] of Object.entries(readStrings())) {
      out[k] = k === "alternate_greetings" ? v.split(/\n-{3,}\n/).map((s) => s.trim()).filter(Boolean)
        : k === "lorebook" ? textToLore(v) : k === "tags" ? v.split(",").map((s) => s.trim()).filter(Boolean) : v;
    }
    if (!("lorebook" in out)) out.lorebook = [];
    return out;
  }
  function scheduleTokens() {
    clearTimeout(tokenTimer);
    tokenTimer = setTimeout(() => { if (screen === "card") send({ type: "count_tokens", texts: readStrings() }); }, 700);
  }

  function renderCard() {
    const box = $("fields");
    box.textContent = "";
    clearTimeout(syncTimer); cardDirty = false; cardDraft = currentDraft;
    $("cfoot").hidden = $("tabs").hidden = !card;
    if (!card) {
      const h = el("div", "hint");
      h.append(el("div", "blank", "?"), el("b", "", "No card yet"), el("div", "desc", "Describe your character in Write, then tap Plan card."), el("div", "starters"));
      h.lastChild.appendChild(mkBtn("Go to write", () => show("chat"), "primary"));
      box.appendChild(h);
      return;
    }
    const hero = el("div", "hero"); hero.id = "hero";
    const pic = el("div", "hero-pic"); pic.id = "heropic";
    pic.title = "Change portrait";
    pic.onclick = () => { portraitOpen = !portraitOpen; renderPortrait(); };
    const meta = el("div", "hero-meta");
    const nm = el("b");
    const tagsEl = el("div", "hero-tags", (card.tags || []).slice(0, 6).join(" \u00b7 ") || "No tags yet");
    const tot = el("div", "hero-tok", "Counting tokens..."); tot.id = "total";
    const acts = el("div", "hero-acts");
    acts.append(
      mkBtn("Portrait", () => { portraitOpen = !portraitOpen; renderPortrait(); }, "link"),
      el("span", "note", "\u00b7"),
      mkBtn("NPCs", openNpcs, "link"),
      el("span", "note", "\u00b7"),
      mkBtn("Review chat", openReview, "link"),
    );
    meta.append(nm, tagsEl, tot, acts);
    hero.append(pic, meta);
    const setName = (v) => {
      nm.textContent = v || "Unnamed character";
      if (!(portrait || editing?.avatar)) pic.textContent = (v || "?").trim().charAt(0).toUpperCase() || "?";
    };
    setName(card.name);
    box.appendChild(hero);

    const pbox = el("div", "portrait-bar"); pbox.id = "portraitbox";
    box.appendChild(pbox);
    const rep_ = el("div", "report"); rep_.id = "report";
    box.appendChild(rep_);

    for (const [title, fields] of SECTIONS) {
      if (title === "Lorebook" && editing?.id) continue;
      const body = el("div", "sec");
      body.dataset.tab = title;
      for (const [key, label, rows] of fields) {
        const w = el("div", "fw");
        const head = el("div", "fh");
        head.appendChild(el("span", "fl", label));
        const tk = el("span", "tk"); tk.dataset.k = key;
        head.appendChild(tk);
        const input = rows === 1 ? document.createElement("input") : document.createElement("textarea");
        if (rows > 1) input.rows = rows;
        input.dataset.key = key;
        if (key === "name") input.addEventListener("input", () => setName(input.value));
        if (key === "tags") input.addEventListener("input", () => { tagsEl.textContent = input.value.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 6).join(" \u00b7 ") || "No tags yet"; });
        const v = card?.[key];
        input.value = key === "alternate_greetings" ? (v || []).join("\n---\n") : key === "lorebook" ? loreToText(v) : key === "tags" ? (v || []).join(", ") : v || "";
        input.addEventListener("input", () => { if (rows > 1) autosize(input); markDirty(); scheduleTokens(); });
        let rwEl = null;
        if (key !== "name") {
          const rw = el("div", "rw"); rw.hidden = true;
          const ri = document.createElement("input"); ri.placeholder = "How should this change?";
          const rb = mkBtn("Rewrite", () => { rw.hidden = !rw.hidden; if (!rw.hidden) ri.focus(); }, "mini");
          const ub = mkBtn("Undo", () => { if (!(key in prevVals)) return; input.value = prevVals[key]; delete prevVals[key]; ub.hidden = true; if (rows > 1) autosize(input); markDirty(); scheduleTokens(); }, "mini");
          ub.hidden = !(key in prevVals); ub.dataset.undo = key;
          head.append(ub, rb);
          const go = mkBtn("Go", () => {
            const ins = ri.value.trim();
            if (!ins || fieldBusy[key]) return;
            send({ type: "rewrite_field", key, instruction: ins, values: readStrings() });
            ri.value = ""; rw.hidden = true;
          }, "primary");
          ri.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); go.click(); } });
          rw.append(ri, go);
          rwEl = rw;
        }
        w.append(head, input);
        if (rwEl) w.appendChild(rwEl);
        body.appendChild(w);
      }
      box.appendChild(body);
    }
    if (editing?.id) box.appendChild(el("div", "note", "Lorebook changes aren't applied when revising an existing character. Edit its lorebook in Lumiverse."));
    $("save").textContent = editing?.id || savedId ? "Update" : "Save";
    const tabs = $("tabs");
    tabs.textContent = "";
    const names = SECTIONS.map((x) => x[0]).filter((t) => !(t === "Lorebook" && editing?.id));
    if (!names.includes(activeTab)) activeTab = names[0];
    const select = (name) => {
      activeTab = name;
      for (const b of tabs.children) b.classList.toggle("on", b.dataset.tab === name);
      for (const sec of box.querySelectorAll(".sec")) sec.hidden = sec.dataset.tab !== name;
      requestAnimationFrame(() => box.querySelectorAll("textarea[data-key]").forEach(autosize));
    };
    for (const n of names) { const b = mkBtn(n === "Scenario and messages" ? "Scenes" : n, () => select(n)); b.dataset.tab = n; tabs.appendChild(b); }
    select(activeTab);
    renderReport();
    renderPortrait();
    scheduleTokens();
    updateHeaderIndicators();
  }

  const fieldName = (k) => SECTIONS.flatMap((x) => x[1]).find((f) => f[0] === k)?.[1].replace(/ \(.*/, "") || k;
  function renderReport() {
    const box = $("report");
    if (!box) return;
    box.textContent = "";
    const top = el("div", "rep-top");
    const check = mkBtn(checking ? "Checking card..." : "Check card quality", () => {
      checking = true; renderReport();
      send({ type: "checkup", card: readCard(), draft: cardDraft });
    }, "mini");
    check.disabled = checking;
    top.appendChild(check);
    if (fixing) {
      top.append(el("span", "note", `Fixing ${fixing.n} of ${fixing.total}...`), mkBtn("Stop", () => send({ type: "stop" }), "stop"));
      box.appendChild(top);
      return;
    }
    if (report && report.draft === cardDraft) {
      const open = report.issues.filter((i) => root.querySelector(`[data-key="${i.field}"]`));
      if (open.length > 1) top.appendChild(mkBtn(`Fix all ${open.length}`, () => {
        fixing = { n: 1, total: new Set(open.map((i) => i.field)).size };
        fixedKeys = [];
        send({ type: "fix_all", issues: open, values: readStrings() });
        renderReport();
      }, "primary"));
      if (fixedKeys.length) top.appendChild(mkBtn("Undo all fixes", () => {
        for (const k of fixedKeys) root.querySelector(`[data-undo="${k}"]`)?.click();
        fixedKeys = []; renderReport();
      }, "mini"));
      box.appendChild(top);
      if (report.summary) box.appendChild(el("div", "note", report.summary));
      if (report.error) box.appendChild(el("div", "note", report.error));
      else if (!report.issues.length && report.full) box.appendChild(el("div", "note", "No problems found."));
      for (const issue of report.issues) {
        if (!root.querySelector(`[data-key="${issue.field}"]`)) continue;
        const row = el("div", "issue"), text = el("div");
        text.append(el("b", "", fieldName(issue.field)), el("span", "", issue.problem));
        row.append(text, mkBtn("Fix \u2192", () => {
          if (fieldBusy[issue.field]) return;
          fieldBusy[issue.field] = true;
          send({ type: "rewrite_field", key: issue.field, instruction: issue.fix, values: readStrings() });
          report.issues = report.issues.filter((x) => x !== issue);
          const tab = SECTIONS.find((x) => x[1].some((f) => f[0] === issue.field))[0];
          [...$("tabs").children].find((b) => b.dataset.tab === tab)?.click();
          renderReport();
        }));
        box.appendChild(row);
      }
    } else {
      box.appendChild(top);
    }
    updateHeaderIndicators();
  }

  // ---------- portrait ----------
  async function shrink(file) {
    const bmp = await createImageBitmap(file), k = Math.min(1, 1024 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.9);
  }
  function renderPortrait() {
    const box = $("portraitbox"), pic = $("heropic");
    if (!box || !pic) return;
    const heroPic = portrait || editing?.avatar || "";
    pic.textContent = "";
    if (heroPic) {
      const im = document.createElement("img");
      im.src = heroPic; im.alt = card?.name || "";
      im.onerror = () => { pic.textContent = (card?.name || "?").trim().charAt(0).toUpperCase() || "?"; };
      pic.appendChild(im);
    } else {
      pic.textContent = (card?.name || "?").trim().charAt(0).toUpperCase() || "?";
    }
    box.hidden = !portraitOpen && !painting;
    box.textContent = "";
    if (box.hidden) return;
    if (painting) {
      box.append(el("div", "note dots", "Painting the portrait"), mkBtn("Stop", () => send({ type: "stop" }), "stop"));
      return;
    }
    const file = document.createElement("input"); file.type = "file"; file.accept = "image/*"; file.hidden = true;
    file.onchange = async () => {
      if (!file.files[0]) return;
      try { send({ type: "set_portrait", draft: cardDraft, url: await shrink(file.files[0]) }); }
      catch { toast("Could not read that picture.", true); }
    };
    const wish = document.createElement("input"); wish.placeholder = "Art style or details (optional)"; wish.value = portraitWish;
    wish.oninput = () => { portraitWish = wish.value; };
    const row = el("div", "rw");
    row.append(
      mkBtn(portrait ? "Change picture" : "Upload", () => file.click(), "mini"),
      mkBtn(portrait ? "Generate again" : "Generate", () => { painting = true; renderPortrait(); send({ type: "gen_portrait", card: readCard(), extra: portraitWish }); }, "primary"),
    );
    if (portrait) row.appendChild(armBtn("Remove", () => send({ type: "set_portrait", draft: cardDraft, url: "" }), "ghost"));
    row.appendChild(mkBtn("Done", () => { portraitOpen = false; renderPortrait(); }, "ghost"));
    box.append(wish, row, file);
    if (portrait) box.appendChild(el("div", "note", `Tap ${editing?.id || savedId ? "Update" : "Save"} to apply this portrait to the character.`));
    else if (editing?.avatar) box.appendChild(el("div", "note", "Showing current library avatar."));
  }

  // ---------- chat review ----------
  function renderReview() {
    const box = $("reviewpane");
    box.textContent = "";
    box.appendChild(el("h2", "", "Review a real chat"));
    if (busy && busyKind === "review") {
      box.append(el("div", "note dots", reviewStatus || "Working"), mkBtn("Stop", () => send({ type: "stop" }), "stop"));
      return;
    }
    if (!(editing?.id || savedId)) {
      box.append(el("div", "note", "First open the character you want to review, then come back here."), mkBtn("Choose a character", openEditPicker, "primary"));
      return;
    }
    if (chats === null) { box.appendChild(el("div", "note", "Looking for chats...")); return; }
    if (chatsError) box.appendChild(el("div", "note", chatsError));
    else if (!chats.length) box.appendChild(el("div", "note", "This character has no chats yet."));
    for (const c of chats) {
      const b = mkBtn("", () => { chosenChat = c.id; renderReview(); }, "tile");
      const text = el("div");
      text.append(el("b", "", `${chosenChat === c.id ? "\u2713 " : ""}${c.name || "Untitled chat"}`), el("small", "", new Date(c.updated * 1000).toLocaleDateString()));
      b.appendChild(text);
      box.appendChild(b);
    }
    if (!chats.some((c) => c.id === chosenChat)) return;
    const pick = (label, options, value) => {
      const sel = el("select");
      for (const [v, t] of options) { const o = el("option", "", t); o.value = v; sel.appendChild(o); }
      sel.value = value;
      const l = el("label", "f", label); l.appendChild(sel); box.appendChild(l);
      return sel;
    };
    const range = pick("How much of the chat", [["200", "Last 200 messages"], ["1000", "Last 1000 messages"], ["0", "Whole chat"]], "200");
    const budget = pick("Most the review may read", [["10000", "About 10k tokens"], ["30000", "About 30k tokens"], ["60000", "About 60k tokens"]], "30000");
    const hid = el("input"); hid.type = "checkbox"; hid.checked = true;
    const hidRow = el("label", "chk"), hidText = el("div", "ct");
    hidText.append(el("span", "", "Include hidden messages"), el("small", "", "Keep this on if a memory extension hides older messages."));
    hidRow.append(hidText, hid);
    box.appendChild(hidRow);
    box.appendChild(el("div", "note", "The sampled messages are sent to your quality check model. Your chat is only read, never changed."));
    box.appendChild(mkBtn("Review this chat", () => {
      reviewStatus = "Starting...";
      send({ type: "review_chat", chatId: chosenChat, range: Number(range.value), budget: Number(budget.value), includeHidden: hid.checked, card });
    }, "primary"));
  }

  // ---------- NPCs ----------
  function openNpcs() {
    npcs = null; chats = null; chatsError = ""; npcChat = "";
    renderNpcs(); show("npc");
    send({ type: "get_npcs" });
    const id = editing?.id || savedId;
    if (id) send({ type: "list_chats", characterId: id });
  }
  function renderNpcs() {
    const box = $("npcpane");
    box.textContent = "";
    box.appendChild(el("h2", "", "NPCs"));
    if (busy && busyKind === "npcs") {
      box.append(el("div", "note dots", "Making NPCs"), mkBtn("Stop", () => send({ type: "stop" }), "stop"));
      return;
    }
    const pick = (label, options, value, parent = box) => {
      const sel = el("select");
      for (const [v, t] of options) { const o = el("option", "", t); o.value = v; sel.appendChild(o); }
      sel.value = value;
      const l = el("label", "f", label); l.appendChild(sel); parent.appendChild(l);
      return sel;
    };
    const idea = el("textarea"); idea.rows = 2; idea.placeholder = "Her strict landlord, three college friends..."; idea.value = npcIdea;
    idea.oninput = () => { npcIdea = idea.value; };
    box.appendChild(idea);
    const count = pick("How many", [["1", "1"], ["3", "3"], ["5", "5"]], "3");
    box.appendChild(mkBtn("Make from idea", () => send({ type: "gen_npcs", idea: npcIdea, count: Number(count.value) }), "primary"));
    if (chats?.length) {
      box.appendChild(el("h2", "", "Or find them in a chat"));
      const chat = pick("Chat", chats.map((c) => [c.id, c.name || "Untitled chat"]), npcChat || chats[0].id);
      chat.onchange = () => { npcChat = chat.value; };
      const range = pick("How much of the chat", [["200", "Last 200 messages"], ["1000", "Last 1000 messages"], ["0", "Whole chat"]], "0");
      const budget = pick("Most it may read", [["10000", "About 10k tokens"], ["30000", "About 30k tokens"], ["60000", "About 60k tokens"]], "30000");
      box.appendChild(el("div", "note", "Hidden messages are included. A sample is sent to your model."));
      box.appendChild(mkBtn("Find in chat", () => send({ type: "gen_npcs", chatId: chat.value, range: Number(range.value), budget: Number(budget.value) })));
    } else box.appendChild(el("div", "note", editing?.id || savedId ? chatsError || "No chats to search yet." : "Save this character to search its chats and save NPCs."));
    if (!npcs?.length) return;
    box.appendChild(el("h2", "", "Made so far"));
    const draft = currentDraft;
    const keep = () => { clearTimeout(npcTimer); npcTimer = setTimeout(() => send({ type: "update_npcs", draft, list: npcs }), 500); };
    npcs.forEach((n, i) => {
      const cardEl = el("div", "fw");
      for (const [key, rows] of [["name", 1], ["keys", 1], ["content", 6]]) {
        const inp = rows > 1 ? el("textarea") : el("input");
        if (rows > 1) inp.rows = rows;
        inp.value = key === "keys" ? [].concat(n.keys).join(", ") : n[key];
        inp.setAttribute("aria-label", key === "keys" ? "Trigger words" : key);
        inp.disabled = n.saved;
        inp.oninput = () => { n[key] = inp.value; keep(); };
        if (key === "keys") cardEl.appendChild(el("div", "note", "Trigger words"));
        cardEl.appendChild(inp);
      }
      const row = el("div", "rw");
      row.append(mkBtn("Make full card", () => { send({ type: "npc_card", npc: n }); show("chat"); }, "mini"),
        armBtn("Remove", () => { npcs.splice(i, 1); clearTimeout(npcTimer); send({ type: "update_npcs", draft, list: npcs }); renderNpcs(); }, "mini"));
      if (n.saved) row.appendChild(el("span", "note", "Saved. Edit it in Lumiverse."));
      cardEl.appendChild(row);
      box.appendChild(cardEl);
    });
    const unsaved = npcs.filter((n) => !n.saved).length;
    if (unsaved) box.appendChild(mkBtn(`Save ${unsaved} to lorebook`, () => { clearTimeout(npcTimer); send({ type: "save_npcs", draft, list: npcs }); }, "primary"));
  }

  // ---------- character references ----------
  function renderRefStrip() {
    const strip = $("refstrip");
    if (!strip) return;
    strip.textContent = "";
    strip.hidden = !refs.length;
    if (!refs.length) return;
    refs.slice(0, 4).forEach((r, i) => {
      const c = el("span", "ca");
      c.style.background = REF_COLORS[i % REF_COLORS.length];
      if (r.avatar) {
        const im = document.createElement("img"); im.src = r.avatar; im.alt = "";
        im.onerror = () => { c.textContent = (r.name || "?").trim().charAt(0).toUpperCase(); };
        c.appendChild(im);
      } else c.textContent = (r.name || "?").trim().charAt(0).toUpperCase();
      strip.appendChild(c);
    });
    if (refs.length > 4) {
      const more = el("span", "ca", `+${refs.length - 4}`);
      more.style.background = "var(--s2)"; more.style.color = "var(--text)"; more.style.fontFamily = "var(--mono)";
      strip.appendChild(more);
    }
    strip.title = `${refs.length} attached reference${refs.length === 1 ? "" : "s"} — tap to manage`;
  }

  function openRefs() {
    refAddOpen = false; refSrcOpen = false; refMenuOpen = false;
    if (!refs.some((r) => r.id === selectedRefId)) selectedRefId = refs[0]?.id || "";
    renderRefs();
    show("refs");
    send({ type: "preview_refs" });
  }

  async function importRefFile(file) {
    try {
      const buf = await file.arrayBuffer();
      const u = new Uint8Array(buf);
      if (u[0] === 0x89 && u[1] === 0x50 && u[2] === 0x4e && u[3] === 0x47) {
        const r = await pngCardJson(buf);
        if (r.error) { toast(r.error, true); return; }
        let avatar = "";
        try { avatar = await imageToJpeg(file, 120, 0.6); } catch {}
        send({ type: "add_ref", source: { kind: "file", fileName: file.name, card: unwrapCard(r.json), avatar } });
      } else if (u[0] === 0x50 && u[1] === 0x4b) {
        const entry = await zipEntry(buf, "card.json");
        if (!entry) { toast("This archive has no card.json inside.", true); return; }
        send({ type: "add_ref", source: { kind: "file", fileName: file.name, card: unwrapCard(JSON.parse(new TextDecoder().decode(entry))) } });
      } else {
        const text = new TextDecoder().decode(u);
        if (text.slice(0, 2000).includes("\u0000")) { toast("Use a PNG card, JSON card, .charx file, or text file.", true); return; }
        let j = null;
        if (text.trim().startsWith("{")) { try { j = JSON.parse(text); } catch {} }
        if (j) send({ type: "add_ref", source: { kind: "file", fileName: file.name, card: unwrapCard(j) } });
        else send({ type: "add_ref", source: { kind: "text", name: file.name.replace(/\.[^.]+$/, ""), text } });
      }
    } catch (err) { toast(`Could not read the file: ${err.message}`, true); }
    $("reffile").value = "";
  }

  function renderRefs() {
    const box = $("refspane");
    if (!box) return;
    const act = root.activeElement;
    const keepNote = act?.dataset?.refnote ? { id: act.dataset.refnote, val: act.value, s: act.selectionStart, e: act.selectionEnd } : null;
    const keepDna = act?.dataset?.refdna ? { id: act.dataset.refdna, val: act.value, s: act.selectionStart, e: act.selectionEnd } : null;
    box.textContent = "";

    if (!refs.some((r) => r.id === selectedRefId)) selectedRefId = refs[0]?.id || "";

    // Avatar cast selector row
    const castRow = el("div", "cast-row");
    refs.forEach((r, idx) => {
      const btn = mkBtn("", () => { selectedRefId = r.id; refMenuOpen = false; renderRefs(); },
        `cast-item${r.id === selectedRefId ? " on" : ""}${r.enabled === false ? " dim" : ""}`);
      const cav = el("span", "cav");
      cav.style.background = REF_COLORS[idx % REF_COLORS.length];
      if (r.avatar) {
        const im = document.createElement("img"); im.src = r.avatar; im.alt = "";
        im.onerror = () => { cav.textContent = (r.name || "?").trim().charAt(0).toUpperCase(); };
        cav.appendChild(im);
      } else cav.textContent = (r.name || "?").trim().charAt(0).toUpperCase();
      btn.append(cav, el("span", "cname", r.name));
      castRow.appendChild(btn);
    });
    if (refs.length < 5) {
      const addBtn = mkBtn("", () => { refSrcOpen = !refSrcOpen; if (!refSrcOpen) refAddOpen = false; renderRefs(); }, "cast-item");
      addBtn.title = "Add character reference";
      addBtn.append(el("span", "cav add", "+"), el("span", "cname", "Add"));
      castRow.appendChild(addBtn);
    }
    box.appendChild(castRow);

    if ((refSrcOpen || !refs.length) && refs.length < 5) {
      const bar = el("div", "ref-src-bar");
      bar.append(
        mkBtn("+ Library", () => {
          pickMode = "ref"; refPick.clear(); characters = null; $("q").value = "";
          $("picktitle").textContent = "Add character references";
          $("pickrolebox").hidden = false;
          $("pickgo").hidden = false; $("pickgo").textContent = "Add selected";
          $("pickgo").disabled = true;
          renderPicker(); show("pick"); send({ type: "list_characters" });
        }),
        mkBtn("+ Card file", () => $("reffile").click()),
        mkBtn("+ Draft / text", () => { refAddOpen = !refAddOpen; renderRefs(); }),
      );
      box.appendChild(bar);
    }

    if (refAddOpen && refs.length < 5) {
      const dr = el("div", "refdrawer");
      const otherDrafts = drafts.filter((d) => d.id !== currentDraft && !refs.some((r) => r.source?.kind === "draft" && r.source?.id === d.id));
      if (otherDrafts.length) {
        dr.appendChild(el("div", "note", "From another draft (must already have a card):"));
        const drow = el("div", "chip-row");
        for (const d of otherDrafts.slice(0, 8)) {
          drow.appendChild(mkBtn(d.title || "Draft", () => {
            send({ type: "add_ref", source: { kind: "draft", id: d.id, name: d.title } });
            refAddOpen = false; refSrcOpen = false;
          }));
        }
        dr.appendChild(drow);
      }
      dr.appendChild(el("div", "note", "Or paste character notes / bio:"));
      const nm = document.createElement("input"); nm.placeholder = "Reference name (e.g. Old concept)"; nm.value = refPasteName;
      nm.oninput = () => { refPasteName = nm.value; };
      const ta = document.createElement("textarea"); ta.rows = 4; ta.placeholder = "Paste appearance, personality, voice notes..."; ta.value = refPasteText;
      ta.oninput = () => { refPasteText = ta.value; };
      dr.append(nm, ta, mkBtn("Add pasted reference", () => {
        if (!ta.value.trim()) { toast("Paste some text first.", true); return; }
        send({ type: "add_ref", source: { kind: "text", name: nm.value.trim() || "Pasted reference", text: ta.value } });
        refPasteName = ""; refPasteText = ""; refAddOpen = false; refSrcOpen = false;
      }, "primary"));
      box.appendChild(dr);
    }

    if (!refs.length) {
      const h = el("div", "hint");
      h.append(el("b", "", "No references pinned"), el("div", "desc", "Pin up to 5 characters from your library, card files, or drafts to guide style, contrast, or shared worldbuilding. Never injected into Test chat."));
      box.appendChild(h);
      return;
    }

    const r = refs.find((x) => x.id === selectedRefId) || refs[0];
    const distBusy = !!refBusy[r.id];
    const srcLabel = r.source?.kind === "library" ? "Library" : r.source?.kind === "draft" ? "Draft" : r.source?.kind === "text" ? "Pasted" : "File";
    const tok = refPreview?.draft === currentDraft && r.id in (refPreview.perRef || {}) ? refPreview.perRef[r.id] : r.tokens;

    const sec = el("div", "mx-section");
    const trow = el("div", "mx-title-row");
    const meta = el("div", "mx-title");
    meta.append(el("b", "", r.name));
    const sub = el("small");
    sub.append(document.createTextNode(`${srcLabel} \u00b7 `), el("code", "", `~${tok || 0} tok`), document.createTextNode(r.loreCount ? ` \u00b7 ${r.loreCount} lore` : ""), document.createTextNode(r.useDna && r.hasDna ? " \u00b7 DNA" : ""));
    meta.appendChild(sub);

    const enBtn = mkBtn("", () => send({ type: "update_ref", id: r.id, patch: { enabled: r.enabled === false } }), "sw-tog" + (r.enabled !== false ? " on" : ""));
    enBtn.setAttribute("role", "switch");
    enBtn.setAttribute("aria-checked", String(r.enabled !== false));
    enBtn.setAttribute("aria-label", `Include ${r.name}`);

    const moreBtn = mkBtn("", (e) => { e.stopPropagation(); refMenuOpen = !refMenuOpen; renderRefs(); }, "icon-btn");
    moreBtn.innerHTML = ICONS.more;
    moreBtn.setAttribute("aria-label", "More actions");
    trow.append(meta, enBtn, moreBtn);

    if (refMenuOpen) {
      const menu = el("div", "mx-menu");
      menu.onclick = (e) => e.stopPropagation();
      const dBtn = mkBtn(distBusy ? "Distilling..." : (r.hasDna ? "Re-distill DNA" : "Distill DNA"), () => {
        refMenuOpen = false;
        if (!distBusy) send({ type: "distill_ref", id: r.id });
      });
      dBtn.disabled = distBusy || (busy && busyKind !== "ref");
      menu.appendChild(dBtn);
      if (r.hasDna) {
        menu.appendChild(mkBtn(refDna[`${currentDraft}:${r.id}`]?.open ? "Hide DNA editor" : "View / edit DNA", () => {
          refMenuOpen = false;
          const dnaKey = `${currentDraft}:${r.id}`;
          const cur = refDna[dnaKey] || (refDna[dnaKey] = { open: false, loaded: false, loading: false, text: "", dnaAt: null });
          cur.open = !cur.open;
          if (cur.open && !cur.loaded && !cur.loading) { cur.loading = true; send({ type: "get_ref_dna", id: r.id }); }
          renderRefs();
        }));
      }
      if (r.source?.kind === "library" || r.source?.kind === "draft") {
        const refB = mkBtn("Refresh snapshot", () => { refMenuOpen = false; send({ type: "refresh_ref", id: r.id }); });
        refB.disabled = distBusy;
        menu.appendChild(refB);
      }
      const remB = armBtn("Remove reference", () => { refMenuOpen = false; send({ type: "remove_ref", id: r.id }); }, "danger-txt", "Tap again to remove");
      remB.disabled = distBusy;
      menu.appendChild(remB);
      trow.appendChild(menu);
    }
    sec.appendChild(trow);

    if (distBusy) {
      const db = el("div", "rw");
      db.append(el("span", "note dots", "Distilling DNA"), mkBtn("Stop", () => send({ type: "stop" }), "stop"));
      sec.appendChild(db);
    }

    // 4-way segmented role rail
    const roleBlk = el("div", "role-block");
    const roleRail = el("div", "seg-rail");
    for (const [val, label] of REF_ROLES) {
      const rb = mkBtn(label, () => send({ type: "update_ref", id: r.id, patch: { role: val } }), (r.role || "blend") === val ? "on" : "");
      roleRail.appendChild(rb);
    }
    const roleInfo = REF_ROLES.find((x) => x[0] === (r.role || "blend"))?.[2] || "";
    roleBlk.append(roleRail, el("div", "role-hint", roleInfo));
    sec.appendChild(roleBlk);

    // Aspect chips
    const aspWrap = el("div");
    aspWrap.appendChild(el("div", "field-lbl", "Aspects"));
    const aspRow = el("div", "chip-row");
    for (const a of REF_ASPECTS) {
      const active = (r.aspects || []).includes(a);
      const ab = mkBtn(a, () => {
        const next = active ? r.aspects.filter((x) => x !== a) : [...(r.aspects || []), a];
        send({ type: "update_ref", id: r.id, patch: { aspects: next } });
      }, active ? "on" : "");
      ab.setAttribute("aria-pressed", String(active));
      aspRow.appendChild(ab);
    }
    aspWrap.appendChild(aspRow);
    sec.appendChild(aspWrap);

    // Hairline toggles
    const togs = el("div", "tog-list");
    const loreRow = el("label", "tog-row" + (!r.loreCount && !r.includeLorebook ? " dis" : ""));
    const loreTxt = el("div", "ct");
    loreTxt.append(el("span", "", `Include lorebook (${r.loreCount || 0} entries)`),
      el("small", "", r.loreCount ? (r.role === "world" ? "Recommended for shared-world refs." : "Off by default to save tokens.") : "No attached or embedded lorebook entries."));
    const loreCb = document.createElement("input"); loreCb.type = "checkbox"; loreCb.checked = !!r.includeLorebook;
    loreCb.disabled = !r.loreCount && !r.includeLorebook;
    loreCb.onchange = () => send({ type: "update_ref", id: r.id, patch: { includeLorebook: loreCb.checked } });
    loreRow.append(loreTxt, loreCb);
    togs.appendChild(loreRow);

    const dnaKey = `${currentDraft}:${r.id}`;
    const dnaSt = refDna[dnaKey];
    if (r.hasDna) {
      const dnaRow = el("label", "tog-row");
      const dnaTxt = el("div", "ct");
      dnaTxt.append(el("span", "", "Use distilled DNA summary"),
        el("small", "", "Compact ~200-tok digest instead of raw slices."));
      const dnaCb = document.createElement("input"); dnaCb.type = "checkbox"; dnaCb.checked = !!r.useDna;
      dnaCb.onchange = () => send({ type: "update_ref", id: r.id, patch: { useDna: dnaCb.checked } });
      dnaRow.append(dnaTxt, dnaCb);
      togs.appendChild(dnaRow);
    }
    sec.appendChild(togs);

    // Quick DNA action row
    const dnaBar = el("div", "field-lbl");
    dnaBar.style.marginBottom = "0";
    dnaBar.appendChild(el("span", "", "Distilled DNA"));
    const dnaLinks = el("div", "rw");
    if (r.hasDna) {
      dnaLinks.appendChild(mkBtn(dnaSt?.open ? "Hide" : "Edit DNA", () => {
        const cur = refDna[dnaKey] || (refDna[dnaKey] = { open: false, loaded: false, loading: false, text: "", dnaAt: null });
        cur.open = !cur.open;
        if (cur.open && !cur.loaded && !cur.loading) { cur.loading = true; send({ type: "get_ref_dna", id: r.id }); }
        renderRefs();
      }, "link"));
    }
    const qDist = mkBtn(distBusy ? "Distilling..." : (r.hasDna ? "Re-distill" : "Distill"), () => {
      if (!distBusy) send({ type: "distill_ref", id: r.id });
    }, "link");
    qDist.disabled = distBusy || (busy && busyKind !== "ref");
    dnaLinks.appendChild(qDist);
    dnaBar.appendChild(dnaLinks);
    sec.appendChild(dnaBar);

    if (r.hasDna && dnaSt?.open) {
      const dbox = el("div", "refdna");
      if (dnaSt.loading && !dnaSt.loaded) {
        dbox.appendChild(el("div", "note", "Loading DNA..."));
      } else {
        const ta = document.createElement("textarea");
        ta.rows = 6; ta.dataset.refdna = r.id; ta.placeholder = "Distilled DNA summary...";
        ta.value = keepDna?.id === r.id ? keepDna.val : (dnaSt.text || "");
        ta.oninput = () => { dnaSt.text = ta.value; };
        const rowd = el("div", "refacts");
        const saveDna = mkBtn("Save DNA", () => send({ type: "save_ref_dna", id: r.id, dna: ta.value }), "primary");
        saveDna.disabled = distBusy;
        rowd.append(saveDna, mkBtn("Close", () => { dnaSt.open = false; renderRefs(); }, "ghost"));
        dbox.append(ta, rowd);
      }
      sec.appendChild(dbox);
    }

    const noteIn = document.createElement("input");
    noteIn.dataset.refnote = r.id;
    noteIn.placeholder = "Note: what to borrow or avoid...";
    noteIn.value = keepNote?.id === r.id ? keepNote.val : (r.note || "");
    noteIn.oninput = () => {
      clearTimeout(refNoteTimer);
      refNoteTimer = setTimeout(() => send({ type: "update_ref", id: r.id, patch: { note: noteIn.value } }), 450);
    };
    sec.appendChild(noteIn);
    box.appendChild(sec);

    // Stacked token budget meter
    const cap = refPreview?.cap || refCap;
    const total = refPreview?.draft === currentDraft
      ? refPreview.total
      : refs.filter((x) => x.enabled !== false).reduce((n, x) => n + (x.tokens || 0), 0);
    const bud = el("div", "budget");
    const bbar = el("div", "budget-bar" + (total > cap ? " over" : ""));
    const legend = el("span", "legend");
    refs.forEach((x, idx) => {
      if (x.enabled === false) return;
      const xtok = refPreview?.draft === currentDraft && x.id in (refPreview.perRef || {}) ? refPreview.perRef[x.id] : (x.tokens || 0);
      if (xtok > 0) {
        const seg = el("div", "seg");
        seg.style.width = `${Math.min(100, (xtok / Math.max(1, cap)) * 100)}%`;
        seg.style.background = total > cap ? "var(--danger)" : REF_DOTS[idx % REF_DOTS.length];
        bbar.appendChild(seg);
      }
      const li = el("span");
      const dot = el("i"); dot.style.background = REF_DOTS[idx % REF_DOTS.length];
      li.append(dot, document.createTextNode(x.name));
      legend.appendChild(li);
    });
    const capMark = el("div", "cap");
    capMark.style.left = `${Math.min(100, Math.round((refInterviewCap / Math.max(1, cap)) * 100))}%`;
    capMark.title = `Chat turn cap (~${refInterviewCap} tok)`;
    bbar.appendChild(capMark);
    const bmeta = el("div", "budget-meta");
    const totSpan = el("span");
    totSpan.append(el("code", "", `${refPreview?.approximate ? "~" : ""}${total}`), document.createTextNode(` / ${cap} tok`));
    bmeta.append(legend, totSpan);
    bud.append(bbar, bmeta);
    if (total > cap) bud.appendChild(el("div", "note", `Over ~${cap} tok cap — raw slices trim automatically. Distill DNA or untick aspects.`));
    box.appendChild(bud);

    if (keepNote) {
      const restored = box.querySelector(`[data-refnote="${keepNote.id}"]`);
      if (restored) { restored.focus(); try { restored.setSelectionRange(keepNote.s, keepNote.e); } catch {} }
    } else if (keepDna) {
      const restored = box.querySelector(`[data-refdna="${keepDna.id}"]`);
      if (restored) { restored.focus(); try { restored.setSelectionRange(keepDna.s, keepDna.e); } catch {} }
    }
  }

  function downloadV2(c) {
    const { lorebook, ...rest } = c;
    const data = { ...rest, extensions: {}, character_version: "1.0", creator: "" };
    if (lorebook && lorebook.length) {
      data.character_book = {
        name: `${c.name || "Character"} Lorebook`, description: "", scan_depth: 4, token_budget: 512, recursive_scanning: false, extensions: {},
        entries: lorebook.map((e, i) => ({ id: i, keys: e.keys, secondary_keys: [], content: e.content, comment: e.comment, enabled: true,
          insertion_order: i, case_sensitive: false, constant: false, selective: false, position: "before_char", priority: 10, extensions: {} })),
      };
    }
    const json = JSON.stringify({ spec: "chara_card_v2", spec_version: "2.0", data }, null, 2);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([json], { type: "application/json" }));
    a.download = `${(c.name || "character").replace(/[^\w-]+/g, "_")}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  // ---------- lists: characters, drafts, history ----------
  function renderPicker() {
    const list = $("plist");
    list.textContent = "";
    if (characters === null) { list.appendChild(el("div", "note", "Loading characters...")); return; }
    const q = $("q").value.trim().toLowerCase();
    const shown = characters.filter((c) => c.name.toLowerCase().includes(q));
    if (!shown.length) list.appendChild(el("div", "note", characters.length ? "No matches." : "No characters found."));
    if (pickMode === "ref") {
      const room = Math.max(0, 5 - refs.length);
      for (const c of shown.slice(0, 200)) {
        const have = refs.some((r) => r.source?.kind === "library" && r.source?.id === c.id);
        const row = el("label", "pickchk" + (have ? " dis" : ""));
        const cb = document.createElement("input"); cb.type = "checkbox";
        cb.checked = have || refPick.has(c.id);
        cb.disabled = have || (!cb.checked && refPick.size >= room);
        cb.onchange = () => {
          if (cb.checked) refPick.add(c.id); else refPick.delete(c.id);
          $("pickgo").textContent = refPick.size ? `Add ${refPick.size} selected` : "Add selected";
          $("pickgo").disabled = !refPick.size;
          renderPicker();
        };
        row.append(cb, avatarEl(c.name, c.avatar), el("span", "pickname", c.name + (have ? " (attached)" : "")));
        list.appendChild(row);
      }
      if (shown.length > 200) list.appendChild(el("div", "note", `Showing first 200 of ${shown.length} characters \u2014 type to filter.`));
      return;
    }
    for (const c of shown.slice(0, 200)) {
      const b = mkBtn("", () => { send({ type: "edit_character", id: c.id }); show("chat"); }, "pickrow");
      b.append(avatarEl(c.name, c.avatar), el("span", "pickname", c.name));
      list.appendChild(b);
    }
    if (shown.length > 200) list.appendChild(el("div", "note", `Showing first 200 of ${shown.length} characters \u2014 type to filter.`));
  }
  function renderDrafts() {
    const list = $("dlist");
    list.textContent = "";
    const items = [...drafts].sort((a, b) => b.updated - a.updated);
    for (const d of items) {
      const row = el("div", "item");
      const main = mkBtn("", () => { if (d.id !== currentDraft) send({ type: "switch_draft", id: d.id }); show("chat"); }, "main" + (d.id === currentDraft ? " cur" : ""));
      main.append(el("span", "", d.title || "New card"), el("small", "", (d.id === currentDraft ? "Open now \u00b7 " : "") + fmtDate(d.updated)));
      const del = armBtn("Delete", () => send({ type: "delete_draft", id: d.id }), "ghost");
      row.append(main, del);
      list.appendChild(row);
    }
    if (!items.length) list.appendChild(el("div", "note", "No drafts yet."));
  }
  function renderHistory() {
    const list = $("hlist");
    list.textContent = "";
    if (backups === null) { list.appendChild(el("div", "note", "Loading...")); return; }
    if (!backups.length) { list.appendChild(el("div", "note", "No previous versions yet. One is saved each time you update this character.")); return; }
    for (const b of backups) {
      const row = el("div", "item");
      const main = el("div", "main");
      main.append(el("span", "", b.name || "(unnamed)"), el("small", "", fmtDate(b.ts)));
      row.append(main, mkBtn("Restore", () => send({ type: "restore_backup", charId: editing?.id || savedId, ts: b.ts }), "primary"));
      list.appendChild(row);
    }
  }

  // ---------- test chat ----------
  function speakerRow() {
    const name = testCard?.name || card?.name || "Character";
    const pic = portrait || editing?.avatar || "";
    const sp = el("div", "rp-speaker");
    const av = el("span", "sp");
    if (pic) {
      const im = document.createElement("img"); im.src = pic; im.alt = "";
      im.onerror = () => { av.textContent = name.charAt(0).toUpperCase(); };
      av.appendChild(im);
    } else av.textContent = name.charAt(0).toUpperCase();
    sp.append(av, document.createTextNode(name));
    return sp;
  }
  function renderTest() {
    const log = $("tlog");
    const near = log.scrollHeight - log.scrollTop - log.clientHeight < 90;
    log.textContent = "";
    $("stress").disabled = testBusy;
    if (stressRows) {
      for (const r of stressRows) {
        log.appendChild(el("div", "note", r.label));
        const urow = el("div", "row user"), ub = el("div", "bubble user");
        ub.innerHTML = md(r.line); urow.appendChild(ub); log.appendChild(urow);
        const arow = el("div", "row assistant"), ab = el("div", "rp-prose");
        ab.innerHTML = md(r.content); arow.append(speakerRow(), ab); log.appendChild(arow);
      }
      if (testBusy) log.appendChild(el("div", "note dots", "Testing"));
      const s = $("tsend");
      if (testBusy) { s.textContent = "Stop"; s.className = "stop send-btn"; }
      else { s.innerHTML = "&uarr;"; s.className = "primary send-btn"; }
      return;
    }
    if (!testMsgs.length && !testBusy) log.appendChild(el("div", "hint", "Say something to see how the character responds."));
    testMsgs.forEach((m, i) => {
      const row = el("div", "row " + m.role);
      if (m.reasoning) row.appendChild(thinkBlock("t" + i, m.reasoning, false));
      if (m.role === "assistant") {
        const b = el("div", "rp-prose"); b.innerHTML = md(m.content);
        row.append(speakerRow(), b);
      } else {
        const b = el("div", "bubble user"); b.innerHTML = md(m.content);
        row.appendChild(b);
      }
      if (!testBusy && m.role === "assistant" && i === testMsgs.length - 1 && i > 0) {
        const acts = el("div", "acts");
        acts.appendChild(mkBtn("Regenerate", () => { testMsgs.pop(); testRun(); }));
        row.appendChild(acts);
      }
      log.appendChild(row);
    });
    if (testBusy) {
      const row = el("div", "row assistant");
      row.appendChild(speakerRow());
      if (testLive.reasoning) { const t = thinkBlock("tlive", testLive.reasoning, !testLive.text); t.lastChild.id = "tlivethink"; row.appendChild(t); }
      const b = el("div", "rp-prose");
      if (testLive.text) b.innerHTML = md(testLive.text); else { b.textContent = testLive.reasoning ? "Thinking" : "Writing"; b.classList.add("dots"); }
      b.id = "tlivebubble"; row.appendChild(b); log.appendChild(row);
    }
    log.scrollTop = near ? log.scrollHeight : log.scrollTop;
    const s = $("tsend");
    if (testBusy) { s.textContent = "Stop"; s.className = "stop send-btn"; }
    else { s.innerHTML = "&uarr;"; s.className = "primary send-btn"; }
  }
  function testRun() {
    testBusy = true; testLive = { text: "", reasoning: "" }; renderTest();
    send({ type: "test_send", card: testCard, messages: testMsgs.map((m) => ({ role: m.role, content: m.content })) });
  }
  let testCard = null;
  function testStart() {
    testCard = readCard();
    const sub = (t) => (t || "").replaceAll("{{char}}", testCard.name || "Character").replaceAll("{{user}}", "User");
    testMsgs = testCard.first_mes ? [{ role: "assistant", content: sub(testCard.first_mes), reasoning: "" }] : [];
    testBusy = false; stressRows = null; renderTest(); show("test");
  }
  function testSend() {
    if (testBusy) { send({ type: "stop" }); return; }
    const t = $("tin").value.trim();
    if (!t) return;
    if (stressRows) testStart();
    $("tin").value = ""; $("tin").style.height = "";
    testMsgs.push({ role: "user", content: t, reasoning: "" });
    testRun();
  }

  // ---------- settings ----------
  const field = (label, input) => { const w = el("label", "f", label); w.appendChild(input); return w; };
  const REASON = [["inherit", "Use my connection's setting"], ["off", "Off"], ["auto", "Auto"], ["low", "Low"], ["medium", "Medium"], ["high", "High"], ["max", "Max"]];

  function presetBlock(p) {
    const box = el("div", "preset"); box.dataset.preset = p.id || "";
    const name = document.createElement("input"); name.placeholder = "Preset name (e.g. Short and punchy)"; name.value = p.name || ""; name.dataset.pn = "1";
    const text = document.createElement("textarea"); text.rows = 3; text.placeholder = "Style instructions added to the card-writing prompt"; text.value = p.text || ""; text.dataset.pt = "1";
    box.append(name, text, mkBtn("Delete preset", () => box.remove(), "ghost"));
    return box;
  }
  function renderSettings() {
    const box = $("setfields");
    box.textContent = "";
    const head = el("div", "set-head");
    head.append(el("h2", "", "Settings"), el("small", "", "Saved per user"));
    box.appendChild(head);

    // Appearance / theme picker (works immediately even while cfg loads)
    const appGrp = el("div", "set-group");
    appGrp.appendChild(el("div", "set-lbl", "Appearance"));
    const grid = el("div", "theme-grid");
    for (const t of THEMES) {
      const btn = mkBtn("", () => {
        applyTheme(t.id);
        for (const c of grid.children) c.classList.toggle("on", c.dataset.themeOpt === t.id);
      }, "theme-card" + (previewTheme === t.id ? " on" : ""));
      btn.dataset.themeOpt = t.id;
      const dot = el("i"); dot.style.background = t.sw;
      const info = el("div"); info.append(el("b", "", t.name), el("small", "", t.desc));
      btn.append(dot, info);
      grid.appendChild(btn);
    }
    appGrp.append(grid, el("div", "note", "Live preview — tap Save to keep or Cancel to revert. Automatic follows your Lumiverse theme."));
    box.appendChild(appGrp);

    if (!cfg) { box.appendChild(el("div", "note", "Loading settings...")); return; }
    const s = cfg.settings;

    const genGrp = el("div", "set-group");
    genGrp.appendChild(el("div", "set-lbl", "Generation"));
    const sel = document.createElement("select"); sel.id = "s_conn";
    sel.appendChild(Object.assign(el("option", "", "Active / default connection"), { value: "" }));
    for (const c of cfg.connections) sel.appendChild(Object.assign(el("option", "", `${c.name}${c.model ? " (" + c.model + ")" : ""}${c.is_default ? " [default]" : ""}`), { value: c.id }));
    sel.value = s.connectionId || "";
    genGrp.appendChild(field("Writer connection", sel));
    const chk = sel.cloneNode(true); chk.id = "s_check";
    chk.options[0].textContent = "Same as above";
    chk.value = s.checkConnectionId || "";
    genGrp.appendChild(field("Quality check model", chk));
    const img = el("select"); img.id = "s_img";
    for (const c of [{ id: "", name: "Default image connection" }, ...(cfg.imageConnections || [])]) { const o = el("option", "", c.name); o.value = c.id; img.appendChild(o); }
    img.value = s.imageConnectionId || "";
    genGrp.appendChild(field("Portrait image connection", img));
    const rs = document.createElement("select"); rs.id = "s_reason";
    for (const [v, l] of REASON) rs.appendChild(Object.assign(el("option", "", l), { value: v }));
    rs.value = s.reasoningMode === "inherit" ? "inherit" : s.reasoningMode === "off" ? "off" : s.reasoningEffort;
    genGrp.appendChild(field("Thinking / reasoning", rs));
    const num = (id, val, ph, step) => { const i = document.createElement("input"); Object.assign(i, { id, type: "number", step, placeholder: ph, value: val ?? "" }); return i; };
    const row2 = el("div", "set-row-2");
    row2.append(field("Temperature", num("s_temp", s.temperature, "0.9", "0.05")), field("Max tokens", num("s_max", s.maxTokens, "8000", "1")));
    genGrp.appendChild(row2);
    box.appendChild(genGrp);

    const preGrp = el("div", "set-group");
    preGrp.append(el("div", "set-lbl", "Lumiverse preset"), el("div", "note", "Apply writing style and rules from a Lumiverse preset to interviews, card writing, and test chat."));
    const pre = document.createElement("select"); pre.id = "s_preset";
    pre.appendChild(Object.assign(el("option", "", "Don't use a preset"), { value: "" }));
    pre.appendChild(Object.assign(el("option", "", "My default preset (auto)"), { value: "auto" }));
    for (const p of cfg.presetOptions || []) pre.appendChild(Object.assign(el("option", "", p.name + (p.isDefault ? " [default]" : "")), { value: p.id }));
    pre.value = s.presetId || "";
    if (pre.value !== (s.presetId || "")) pre.value = "";
    pre.onchange = loadPresetBlocks;
    preGrp.appendChild(field("Preset", pre));
    if (cfg.presetPermission === false) preGrp.appendChild(el("div", "note", "Card Forge needs the Presets permission. Grant it in Lumiverse's Extensions panel."));
    const pinfo = el("div", "note"); pinfo.id = "s_pinfo";
    const pbl = el("div", "list"); pbl.id = "s_blocks";
    preGrp.append(pinfo, pbl);
    box.appendChild(preGrp);
    presetBlocks = null;
    if (s.presetId) loadPresetBlocks();

    const proGrp = el("div", "set-group");
    proGrp.appendChild(el("div", "set-lbl", "Prompts"));
    const ta = (id, val, rows) => { const t = document.createElement("textarea"); Object.assign(t, { id, rows, value: val || "" }); return t; };
    proGrp.append(
      field("Interviewer prompt", ta("s_int", s.interviewPrompt, 8)),
      field("Card-writing prompt", ta("s_fin", s.finalizePrompt, 8)),
      field("Extra card requirements (language, length, POV...)", ta("s_style", s.styleNotes, 3)),
    );
    box.appendChild(proGrp);

    const spGrp = el("div", "set-group");
    spGrp.append(el("div", "set-lbl", "Style presets"), el("div", "note", "Named style notes you can pick next to Plan / Write card."));
    const pbox = el("div", "list"); pbox.id = "s_presets";
    for (const p of s.presets || []) pbox.appendChild(presetBlock(p));
    spGrp.append(pbox, mkBtn("+ Add preset", () => pbox.appendChild(presetBlock({ id: "", name: "", text: "" })), "mini"));
    box.appendChild(spGrp);
  }
  function loadPresetBlocks() {
    const id = $("s_preset").value;
    presetBlocks = null;
    $("s_blocks").textContent = "";
    $("s_pinfo").textContent = id ? "Loading blocks..." : "";
    if (id) send({ type: "list_preset_blocks", presetId: id });
  }
  function renderPresetBlocks(msg) {
    if (!$("s_preset") || $("s_preset").value !== msg.presetId) return;
    presetBlocks = msg;
    const box = $("s_blocks");
    box.textContent = "";
    $("s_pinfo").textContent = msg.note || (msg.blocks.length ? `Blocks in "${msg.name}". Tick style and content rules.` : "");
    const sel = new Set(msg.selected);
    for (const b of msg.blocks) {
      const row = el("label", "chk");
      const cb = document.createElement("input"); cb.type = "checkbox"; cb.dataset.bid = b.id; cb.checked = sel.has(b.id);
      cb.addEventListener("change", schedulePresetPreview);
      const ct = el("div", "ct");
      ct.append(el("b", "", b.name), el("small", "", `${b.role}${b.enabled ? "" : ", currently off"} \u00b7 ${b.chars} chars${b.preview ? " \u00b7 " + b.preview : ""}`));
      row.append(ct, cb);
      box.appendChild(row);
    }
    schedulePresetPreview();
  }
  function checkedBlockIds() { return [...root.querySelectorAll("[data-bid]")].filter((c) => c.checked).map((c) => c.dataset.bid); }
  function schedulePresetPreview() {
    clearTimeout(presetTimer);
    presetTimer = setTimeout(() => { if (screen === "set" && presetBlocks) send({ type: "preview_preset", presetId: $("s_preset").value, blockIds: checkedBlockIds() }); }, 500);
  }

  function readSettings() {
    const n = (id) => { const v = $(id).value.trim(); return v === "" ? null : Number(v); };
    const r = $("s_reason").value;
    const presetsOut = [...root.querySelectorAll("[data-preset]")].map((b) => ({
      id: b.dataset.preset, name: b.querySelector("[data-pn]").value, text: b.querySelector("[data-pt]").value }));
    return {
      connectionId: $("s_conn").value || null, checkConnectionId: $("s_check").value || null, imageConnectionId: $("s_img").value || null,
      temperature: n("s_temp"), maxTokens: n("s_max"),
      reasoningMode: r === "inherit" ? "inherit" : r === "off" ? "off" : "custom", reasoningEffort: r === "inherit" || r === "off" ? "medium" : r,
      interviewPrompt: $("s_int").value, finalizePrompt: $("s_fin").value, styleNotes: $("s_style").value,
      presets: presetsOut, activePreset, presetId: $("s_preset").value,
      presetBlockIds: presetBlocks && presetBlocks.presetId === $("s_preset").value ? checkedBlockIds() : (cfg.settings.presetId === $("s_preset").value ? cfg.settings.presetBlockIds : null),
      theme: previewTheme,
    };
  }

  // ---------- import ----------
  async function importFile(file) {
    try {
      const buf = await file.arrayBuffer();
      const u = new Uint8Array(buf);
      if (u[0] === 0x89 && u[1] === 0x50 && u[2] === 0x4e && u[3] === 0x47) {
        const r = await pngCardJson(buf);
        if (r.error) { toast(r.error, true); return; }
        send({ type: "import_card", card: unwrapCard(r.json) });
      } else if (u[0] === 0x50 && u[1] === 0x4b) {
        const entry = await zipEntry(buf, "card.json");
        if (!entry) { toast("This archive has no card.json inside.", true); return; }
        send({ type: "import_card", card: unwrapCard(JSON.parse(new TextDecoder().decode(entry))) });
      } else {
        const text = new TextDecoder().decode(u);
        if (text.slice(0, 2000).includes("\u0000")) { toast("Unsupported file type. Use a PNG card, a JSON card, a .charx file, or a text file.", true); return; }
        let j = null;
        if (text.trim().startsWith("{")) { try { j = JSON.parse(text); } catch {} }
        if (j) send({ type: "import_card", card: unwrapCard(j) });
        else { send({ type: "import_text", text }); toast("Converting text into a card..."); }
      }
    } catch (err) { toast(`Could not read the file: ${err.message}`, true); }
    $("file").value = "";
  }

  // ---------- wiring ----------
  function renderTray() {
    const tray = $("tray");
    tray.textContent = "";
    tray.hidden = !pending.length;
    for (const p of pending) {
      const it = el("div", "it");
      if (p.kind === "image" && p.thumb) { const im = document.createElement("img"); im.src = p.thumb; im.alt = p.name; it.appendChild(im); }
      else it.appendChild(el("span", "nm", p.name));
      if (p.status === "uploading") it.appendChild(el("span", "st", "Uploading..."));
      it.appendChild(mkBtn("\u00d7", () => { pending = pending.filter((x) => x.id !== p.id); if (p.status !== "failed") send({ type: "detach", id: p.id }); renderTray(); }));
      tray.appendChild(it);
    }
  }
  async function addFiles(files) {
    for (const file of files) {
      if (pending.length >= 6) { toast("You can attach up to 6 files per message.", true); break; }
      const id = Math.random().toString(36).slice(2, 10);
      const item = { id, name: file.name || "file", kind: "text", status: "uploading" };
      pending.push(item); renderTray();
      try {
        const a = await prepareAttachment(file);
        Object.assign(item, { name: a.name || item.name, kind: a.kind, thumb: a.thumb });
        send({ type: "attach", id, kind: a.kind, name: item.name, mime: a.mime, data: a.data, text: a.text, truncated: a.truncated, thumb: a.thumb });
        if (a.truncated) toast(`"${item.name}" is long, so only the first 60,000 characters are used.`);
      } catch (err) {
        pending = pending.filter((x) => x.id !== id); renderTray();
        toast(err.message || "Could not read that file.", true);
      }
    }
  }

  function sendInput() {
    if (busy) { send({ type: "stop" }); return; }
    if (pending.some((p) => p.status === "uploading")) { toast("Still uploading the attachments..."); return; }
    const text = [...picked, $("input").value.trim()].filter(Boolean).join("\n");
    const ready = pending.filter((p) => p.status === "ready");
    if (!text && !ready.length) return;
    $("input").value = ""; $("input").style.height = ""; picked.clear();
    send({ type: "send", content: text, attachmentIds: ready.map((p) => p.id) });
    pending = []; renderTray();
  }
  const grow = (t, max) => { t.style.height = "auto"; t.style.height = Math.min(t.scrollHeight + 2, max) + "px"; };

  if (!docked) {
    fab.onclick = () => { host.style.display = "block"; fab.style.display = "none"; };
    $("close").onclick = () => { host.style.display = "none"; fab.style.display = ""; };
  }
  const coarse = matchMedia("(pointer: coarse)").matches;
  $("send").onclick = sendInput;
  $("attach").onclick = () => $("filein").click();
  $("refstrip").onclick = openRefs;
  $("filein").onchange = () => { const f = [...$("filein").files]; $("filein").value = ""; if (f.length) addFiles(f); };
  $("input").addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing && !coarse) { e.preventDefault(); sendInput(); } });
  $("input").addEventListener("input", () => grow($("input"), 140));
  $("tsend").onclick = testSend;
  $("tin").addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing && !coarse) { e.preventDefault(); testSend(); } });
  $("tin").addEventListener("input", () => grow($("tin"), 120));
  $("trestart").onclick = () => { if (!testBusy) testStart(); };

  let testSig = "";
  const openCard = () => { flushCard(); renderCard(); show("card"); };
  $("nav_chat").onclick = () => show("chat");
  $("nav_refs").onclick = openRefs;
  $("nav_card").onclick = openCard;
  $("nav_test").onclick = () => {
    openCard();
    if (!card) return;
    const sig = currentDraft + JSON.stringify(readCard());
    if (sig !== testSig) { testSig = sig; testStart(); } else show("test");
  };
  $("gear").onclick = () => { if (screen === "set") show(lastMain); else openSettings(); };

  // Hub events + keyboard shortcuts
  $("openHub").onclick = openHub;
  $("closeHub").onclick = closeHub;
  $("hubBack").onclick = (e) => { if (e.target === $("hubBack")) closeHub(); };
  $("hubQ").addEventListener("input", renderHub);
  $("hubQ").addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.preventDefault(); closeHub(); }
    if (e.key === "Enter") { const first = $("hubBody").querySelector(".hrow"); if (first) first.click(); }
  });
  root.addEventListener("click", () => { if (refMenuOpen) { refMenuOpen = false; if (screen === "refs") renderRefs(); } });
  const onKey = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if ($("hubBack").hidden) openHub(); else closeHub();
    } else if ((e.metaKey || e.ctrlKey) && e.key === ",") {
      e.preventDefault(); closeHub(); openSettings();
    } else if (e.key === "Escape") {
      if (!$("hubBack").hidden) { e.preventDefault(); closeHub(); }
      else if (refMenuOpen) { refMenuOpen = false; renderRefs(); }
    }
  };
  root.addEventListener("keydown", onKey);

  $("stress").onclick = () => { if (testBusy) return; stressRows = []; testBusy = true; renderTest(); send({ type: "stress", card: testCard }); };
  $("preset").onchange = () => { activePreset = $("preset").value; };
  $("finalize").onclick = () => {
    errorText = errorRaw = "";
    if (!messages[messages.length - 1]?.brief) send({ type: "plan", presetId: $("preset").value });
    else if (!card && !editing && !voicesShown()) send({ type: "voices" });
    else write("");
  };
  $("drafts").onclick = () => { renderDrafts(); show("drafts"); send({ type: "list_drafts" }); };
  $("draftsback").onclick = () => show(lastMain);
  $("draftnew").onclick = () => { errorText = ""; show("chat"); send({ type: "new_draft" }); };
  $("review").onclick = openReview;
  $("revback").onclick = () => show(card ? "card" : "chat");
  $("npcs").onclick = openNpcs;
  $("npcback").onclick = () => show(card ? "card" : "chat");
  $("refs").onclick = openRefs;
  $("refsback").onclick = () => show(lastMain === "refs" ? "chat" : lastMain);
  $("refschat").onclick = () => show("chat");
  $("reffile").onchange = () => { const f = $("reffile").files[0]; if (f) importRefFile(f); };
  $("pick").onclick = openEditPicker;
  $("q").addEventListener("input", renderPicker);
  $("pickback").onclick = () => show(pickMode === "ref" ? "refs" : lastMain);
  $("pickgo").onclick = () => {
    if (!refPick.size) return;
    const role = $("pickrole")?.value || "blend";
    send({ type: "add_ref", items: [...refPick].map((id) => ({ source: { kind: "library", id }, role })) });
    refPick.clear(); pickMode = "edit"; $("pickrolebox").hidden = true; openRefs();
  };
  $("imp").onclick = () => show("import");
  $("impback").onclick = () => show(lastMain);
  $("file").onchange = () => { const f = $("file").files[0]; if (f) importFile(f); };
  $("impgo").onclick = () => { if (busy && busyKind === "import") { send({ type: "stop" }); return; } const t = $("paste").value.trim(); if (!t) { toast("Paste some text first.", true); return; } send({ type: "import_text", text: t }); toast("Converting text into a card..."); };
  $("hist").onclick = openHistory;
  $("histbtn").onclick = openHistory;
  $("histback").onclick = () => show(card ? "card" : "chat");
  $("setback").onclick = () => { applyTheme(savedTheme); show(lastMain); };
  $("setreset").onclick = () => { if (cfg) { $("s_int").value = cfg.defaults.interviewPrompt; $("s_fin").value = cfg.defaults.finalizePrompt; toast("Prompts reset. Press Save to keep that."); } };
  $("setsave").onclick = () => {
    if (cfg) send({ type: "save_settings", settings: readSettings() });
    else { commitTheme(previewTheme); toast("Theme saved."); show(lastMain); }
  };
  $("dl").onclick = () => downloadV2(readCard());
  $("save").onclick = () => send({ type: "save_card", card: readCard() });

  const off = ctx.onBackendMessage((msg) => {
    switch (msg?.type) {
      case "state":
        messages = msg.messages || []; card = msg.card || null; editing = msg.editing || null;
        savedId = msg.savedId || null; drafts = msg.drafts || drafts; refs = msg.refs || []; refCap = msg.refCap || refCap; refInterviewCap = msg.refInterviewCap || refInterviewCap;
        currentDraft = msg.currentDraft || currentDraft;
        if (msg.theme && screen !== "set") commitTheme(msg.theme);
        if (currentDraft !== portraitFor) { portraitFor = currentDraft; portrait = null; painting = false; send({ type: "get_portrait" }); }
        presets = msg.presets || []; activePreset = msg.activePreset || "";
        if (typeof msg.busy === "boolean") { busy = msg.busy; busyKind = msg.busyKind || ""; }
        if (!refs.some((r) => r.id === selectedRefId)) selectedRefId = refs[0]?.id || "";
        renderChat();
        if (screen === "drafts") renderDrafts();
        if (screen === "refs") renderRefs();
        if (!$("hubBack").hidden) renderHub();
        break;
      case "busy": busy = !!msg.value; busyKind = msg.kind || ""; if (busy) { if (busyKind === "reply") voices = null; stage = ""; errorText = errorRaw = ""; delete thinkOpen.live; live = { text: "", reasoning: "" }; } renderChat(); if (screen === "npc" && busy && busyKind === "npcs") renderNpcs(); if (screen === "refs") renderRefs(); break;
      case "refs_preview": refPreview = msg; if (screen === "refs") renderRefs(); break;
      case "ref_busy": refBusy[msg.id] = !!msg.value; if (screen === "refs") renderRefs(); break;
      case "ref_dna": {
        const key = `${msg.draft}:${msg.id}`;
        const prev = refDna[key] || { open: false };
        refDna[key] = { ...prev, loaded: true, loading: false, text: msg.dna || "", dnaAt: msg.dnaAt || null };
        if (screen === "refs" && msg.draft === currentDraft) renderRefs();
        break;
      }
      case "preset_blocks": renderPresetBlocks(msg); break;
      case "preset_preview": {
        const info = $("s_pinfo");
        if (info && presetBlocks) {
          info.textContent = msg.chars
            ? `Selected blocks add ${msg.approximate ? "about " : ""}${msg.tokens} tokens to each request${msg.capped ? " (cut off at the 12,000 character limit)" : ""}.`
            : "No blocks selected, so the preset adds nothing.";
        }
        break;
      }
      case "attached": { const p = pending.find((x) => x.id === msg.id); if (p) { p.status = "ready"; renderTray(); } break; }
      case "attach_error": pending = pending.filter((x) => x.id !== msg.id); renderTray(); toast(msg.message || "Could not attach that file.", true); break;
      case "attach_restore":
        for (const a of msg.items || []) if (!pending.some((x) => x.id === a.id)) pending.push({ id: a.id, name: a.name, kind: a.kind, thumb: a.thumb, status: "ready" });
        renderTray(); break;
      case "notice": toast(msg.message); break;
      case "stream": live = { text: msg.content || "", reasoning: msg.reasoning || "" }; updateLive(); break;
      case "characters": characters = msg.list || []; if (screen === "pick") renderPicker(); break;
      case "backups": backups = msg.list || []; if (screen === "hist") renderHistory(); break;
      case "restored": toast(`Restored "${msg.name || "character"}" to the earlier version.`); break;
      case "settings":
        cfg = msg;
        if (msg.settings?.theme) { savedTheme = THEME_IDS.has(msg.settings.theme) ? msg.settings.theme : "auto"; if (screen === "set") applyTheme(savedTheme); }
        if (screen === "set") renderSettings();
        break;
      case "settings_saved":
        if (msg.theme) commitTheme(msg.theme);
        else commitTheme(previewTheme);
        toast("Settings saved.");
        show(lastMain);
        break;
      case "stage": stage = msg.label; live = { text: "", reasoning: "" }; renderChat(); break;
      case "voices": voices = { draft: msg.draft, list: msg.list || [] }; renderChat(); break;
      case "report": checking = false; report = { draft: msg.draft, issues: msg.issues || [], error: msg.error, summary: msg.summary, full: true }; renderReport(); break;
      case "fix_progress": if (fixing) fixing.n = msg.n; renderReport(); break;
      case "fix_done":
        fixing = null; fixedKeys = msg.fixed || [];
        if (report) report = { ...report, full: false, issues: report.issues.filter((i) => !fixedKeys.includes(i.field)) };
        renderReport();
        toast(msg.error || `Fixed ${fixedKeys.length} of ${msg.total} fields. Read them over, then tap ${editing?.id || savedId ? "Update" : "Save"}.`, !!msg.error);
        break;
      case "portrait":
        if (msg.draft !== currentDraft) break;
        portrait = msg.url; painting = false;
        renderPortrait();
        updateHeaderIndicators();
        if (msg.error) toast(msg.error, true);
        break;
      case "chats": chats = msg.list || []; chatsError = msg.error || ""; if (screen === "review") renderReview(); if (screen === "npc") renderNpcs(); break;
      case "npcs":
        if (msg.draft !== currentDraft) break;
        npcs = msg.list || [];
        if (screen === "npc") renderNpcs();
        if (msg.error || msg.note) toast(msg.error || msg.note, !!msg.error);
        break;
      case "review_status": reviewStatus = msg.text; if (screen === "review") renderReview(); break;
      case "review_done": reviewStatus = ""; if (screen === "review") renderReview(); if (msg.error) toast(msg.error, true); break;
      case "stress_result": stressRows?.push(msg); renderTest(); break;
      case "stress_done": testBusy = false; renderTest(); if (msg.error) toast(msg.error, true); break;
      case "card": card = msg.card; checking = false; fixedKeys = []; report = { draft: currentDraft, issues: msg.issues || [] }; renderCard(); show("card"); renderChat(); break;
      case "tokens": {
        let total = 0;
        for (const [k, n] of Object.entries(msg.counts || {})) {
          total += n;
          const s = root.querySelector(`.tk[data-k="${k}"]`);
          if (s) s.textContent = n ? `${msg.approximate ? "~" : ""}${n}` : "";
        }
        const t = root.getElementById("total");
        if (t) t.textContent = `${msg.approximate ? "~" : ""}${total} tokens across all fields`;
        break;
      }
      case "field_busy": {
        fieldBusy[msg.key] = !!msg.value;
        const inp = root.querySelector(`[data-key="${msg.key}"]`);
        if (inp) { inp.disabled = !!msg.value; if (msg.value) inp.dataset.old = inp.value; }
        break;
      }
      case "field": {
        const inp = root.querySelector(`[data-key="${msg.key}"]`);
        if (inp) {
          prevVals[msg.key] = inp.dataset.old ?? inp.value;
          inp.value = msg.value;
          if (inp.tagName === "TEXTAREA") autosize(inp);
          const u = root.querySelector(`[data-undo="${msg.key}"]`); if (u) u.hidden = false;
          markDirty(); if (screen !== "card") flushCard();
          scheduleTokens();
        }
        break;
      }
      case "test_stream": testLive = { text: msg.content || "", reasoning: msg.reasoning || "" }; updateTestLive(); break;
      case "test_done": testBusy = false; if (msg.content) testMsgs.push({ role: "assistant", content: msg.content, reasoning: msg.reasoning || "" }); renderTest(); break;
      case "test_error": testBusy = false; renderTest(); toast(msg.message, true); break;
      case "error": errorText = msg.message; errorRaw = msg.raw || ""; if (screen !== "chat") toast(msg.message, true); renderChat(); break;
      case "saved":
        $("save").textContent = "Update";
        updateHeaderIndicators();
        toast(`${msg.updated ? "Updated" : "Saved"} "${msg.name || "character"}"${msg.lorebook ? ` with ${msg.lorebook} lorebook entries` : ""}.${msg.note ? " " + msg.note : ""}`, !!msg.note && !!msg.noteBad || (!msg.updated && !!msg.note));
        break;
      case "save_unavailable":
        toast(`Couldn't save directly (${msg.reason}). Downloaded a card file instead; import it in Lumiverse.`, true);
        downloadV2(readCard());
        break;
    }
  });

  // Button inside the native character editor to revise that character here.
  let edTab = null, offEd = null;
  try {
    if (docked && typeof ctx.ui?.registerCharacterEditorTab === "function") {
      edTab = ctx.ui.registerCharacterEditorTab({ id: "forge-edit", title: "Card Forge" });
      const drawEd = () => {
        edTab.root.replaceChildren();
        const st = ctx.ui.characterEditor.getState();
        if (!st.open || !st.characterId) return;
        const w = el("div"); w.style.cssText = "padding:14px;display:flex;flex-direction:column;gap:10px;color:var(--lumiverse-text)";
        w.appendChild(el("div", "", "Revise this character by chatting with Card Forge. Save any changes in the editor first."));
        const b = el("button", "", "Improve with Card Forge");
        b.style.cssText = "padding:9px 12px;border-radius:10px;cursor:pointer;border:1px solid var(--lumiverse-primary);background:var(--lumiverse-primary);color:var(--lumiverse-primary-contrast,#fff);font-weight:600";
        b.onclick = () => { send({ type: "edit_character", id: st.characterId }); show("chat"); tab.activate(); };
        const rb = el("button", "", "Use as reference");
        rb.style.cssText = "padding:9px 12px;border-radius:10px;cursor:pointer;border:1px solid var(--lumiverse-border,#555);background:transparent;color:var(--lumiverse-text);font-weight:600";
        rb.onclick = () => { send({ type: "add_ref", source: { kind: "library", id: st.characterId } }); openRefs(); tab.activate(); };
        w.append(b, rb); edTab.root.appendChild(w);
      };
      offEd = ctx.ui.characterEditor.onChange(drawEd);
      drawEd();
    }
  } catch (err) { console.warn("[cardforge] character editor tab unavailable", err); }

  show("chat");
  renderChat();
  send({ type: "ready" });

  return () => {
    flushCard(); off(); try { offEd?.(); } catch {} try { edTab?.destroy(); } catch {} try { tab?.destroy(); } catch {}
    host.remove(); fab?.remove();
  };
}
