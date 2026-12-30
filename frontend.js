// Card Forge frontend. Plain ESM, no build step.
// Lives in a Lumiverse sidebar tab (floating panel fallback). Styled with Lumiverse theme variables.

const ICON = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16l1-4 8-8 3 3-8 8z"/><path d="M11 6l3 3"/><path d="M15 14v4M13 16h4"/></svg>';

const SECTIONS = [
  ["Basics", [["name", "Name", 1], ["tags", "Tags (comma-separated)", 1]]],
  ["Character", [["description", "Description", 7], ["personality", "Personality", 4]]],
  ["Scenario and messages", [["scenario", "Scenario", 4], ["first_mes", "First message", 7],
    ["alternate_greetings", "Alternate greetings (separate with a line containing ---)", 4], ["mes_example", "Example dialogue", 7]]],
  ["Lorebook", [["lorebook", "Lorebook entries. Per entry: title on the first line, a line starting with Keys: (comma-separated triggers), then the content. Separate entries with a line containing ---", 8]]],
  ["Advanced", [["system_prompt", "System prompt", 3], ["post_history_instructions", "Post-history instructions", 3], ["creator_notes", "Creator notes", 3]]],
];

const CSS = `
:host{all:initial;display:block;height:100%;
  --text:var(--lumiverse-text,#eee9f0);--pri:var(--lumiverse-primary,#e0768c);--pri-c:var(--lumiverse-primary-contrast,#fff);
  --bg:var(--lumiverse-bg,#141117);--elev:var(--lumiverse-bg-elevated,#201b24);--danger:var(--lumiverse-danger,#e5636d);
  /* Surfaces come from the text and accent colours, so they stay visible on any theme. */
  --s1:color-mix(in srgb,var(--text) 7%,transparent);--s2:color-mix(in srgb,var(--text) 12%,transparent);
  --line:color-mix(in srgb,var(--text) 17%,transparent);--muted:color-mix(in srgb,var(--text) 74%,transparent);--dim:color-mix(in srgb,var(--text) 56%,transparent);
  --tint:color-mix(in srgb,var(--pri) 18%,transparent);
  --serif:"Iowan Old Style","Palatino Linotype",Palatino,"Noto Serif",Georgia,serif;
  font-family:var(--lumiverse-font-family,system-ui,sans-serif);font-size:14px;line-height:1.5;color:var(--text)}
*{box-sizing:border-box}
[hidden]{display:none!important}
.app{display:flex;flex-direction:column;height:100%;min-height:440px;position:relative;background:color-mix(in srgb,var(--bg) 82%,transparent)}
svg{width:20px;height:20px;flex:none}
button{font:inherit;color:inherit;cursor:pointer;border:1px solid var(--line);background:var(--s1);border-radius:12px;padding:8px 13px;min-height:38px}
button:hover:not(:disabled){border-color:var(--pri)}
button:focus-visible{outline:2px solid var(--pri);outline-offset:2px}
button:disabled{opacity:.4;cursor:default}
button.primary,button.stop{background:var(--pri);border-color:var(--pri);color:var(--pri-c);font-weight:700}
button.stop,button.danger{background:var(--danger);border-color:var(--danger);color:#fff}
button.ghost{background:transparent}
button.icon{width:40px;min-height:40px;padding:0;display:grid;place-items:center;flex:none}
button.mini{font-size:12px;min-height:28px;padding:0 10px;border-radius:99px;background:var(--tint);border-color:transparent}
textarea,input,select{width:100%;font:inherit;color:var(--text);background:var(--s1);border:1px solid var(--line);border-radius:12px;padding:9px 12px;outline:none}
textarea{resize:vertical;line-height:1.55}
textarea:focus,input:focus,select:focus{border-color:var(--pri)}
select option{background:var(--elev);color:var(--text)}

header{display:flex;align-items:center;gap:10px;padding:10px 12px;border-bottom:1px solid var(--line)}
.slot{width:36px;height:48px;flex:none;border-radius:8px;border:1.5px solid var(--pri);display:grid;place-items:center;font:700 20px var(--serif);
  background:linear-gradient(to top,var(--tint) var(--fill,0%),transparent var(--fill,0%))}
.title{flex:1;min-width:0;display:flex;flex-direction:column}
.title b{font:700 18px/1.25 var(--serif);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.title span{font-size:12px;color:var(--muted)}
main{display:flex;flex-direction:column;flex:1;min-height:0}
nav{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:6px 8px;border-top:1px solid var(--line);background:var(--s1)}
nav button{display:flex;flex-direction:column;align-items:center;gap:1px;padding:5px 0;font-size:11.5px;border:0;background:transparent;color:var(--dim)}
nav button.on{background:var(--tint);color:var(--text);font-weight:700}
nav button.on svg{color:var(--pri)}
nav button.has span::after{content:"";display:inline-block;width:6px;height:6px;margin-left:4px;border-radius:50%;background:var(--pri);vertical-align:middle}

.log{flex:1;overflow-y:auto;padding:16px 14px;display:flex;flex-direction:column;gap:18px}
.hint{margin:auto 0;text-align:center;color:var(--muted)}
.blank{width:92px;height:128px;margin:0 auto 16px;border-radius:14px;border:2px dashed var(--pri);display:grid;place-items:center;font:700 46px var(--serif);color:var(--pri);background:var(--tint);transform:rotate(-4deg)}
.hint b{display:block;color:var(--text);margin-bottom:4px;font:700 22px/1.3 var(--serif)}
.starters{display:flex;flex-direction:column;gap:8px;margin-top:18px;text-align:left}.starters button{text-align:left;padding:11px 14px}
.row{display:flex;flex-direction:column;gap:6px}
.row.user{align-self:flex-end;align-items:flex-end;max-width:86%}
.row.assistant{align-items:stretch}
.bubble{white-space:pre-wrap;overflow-wrap:anywhere}
.bubble.user{background:var(--pri);color:var(--pri-c);padding:10px 15px;border-radius:18px 18px 4px 18px}
.bubble.assistant{background:var(--s1);padding:12px 15px;border-radius:4px 18px 18px 18px;line-height:1.65}
.bubble.plan{border:1px solid var(--pri);background:var(--tint);border-radius:16px}
.bubble.plan::before{content:"Card plan";display:block;font:700 17px var(--serif);margin-bottom:6px}
.bubble code{font-family:var(--lumiverse-font-mono,monospace);font-size:12.5px;background:var(--s2);padding:1px 5px;border-radius:5px}
.bubble em{color:var(--muted)}
.dots::after{content:"...";animation:b 1s steps(4) infinite}
@keyframes b{0%{content:""}25%{content:"."}50%{content:".."}75%{content:"..."}}
details.think{font-size:12.5px;color:var(--muted)}details.think summary{cursor:pointer;color:var(--dim)}
details.think .tt{margin-top:4px;padding:7px 10px;border-left:2px solid var(--pri);white-space:pre-wrap;max-height:240px;overflow:auto}
.chips,.voices{display:flex;flex-direction:column;gap:8px}
.chips button{display:flex;gap:10px;align-items:center;text-align:left;padding:10px 12px}
.chips button:not(.go)::before{content:"";width:20px;height:20px;flex:none;border:1.5px solid var(--dim);border-radius:6px;display:grid;place-items:center;font-size:13px;line-height:1}
.chips button.on{border-color:var(--pri);background:var(--tint)}
.chips button.on::before{content:"\\2713";background:var(--pri);border-color:var(--pri);color:var(--pri-c)}
.chips button.go{justify-content:center;background:var(--pri);color:var(--pri-c);font-weight:700}
.voices button{text-align:left;padding:12px 14px;display:flex;flex-direction:column;gap:4px;border-left:3px solid var(--pri)}
.voices button span{color:var(--muted);font:italic 14px/1.5 var(--serif)}
.acts{display:flex;gap:2px;align-items:center;flex-wrap:wrap}.row.user .acts{justify-content:flex-end}
.acts button{font-size:12px;min-height:28px;padding:0 8px;background:transparent;border-color:transparent;color:var(--dim)}
.acts .sw{font-size:12px;color:var(--dim)}
.err{margin:0 12px 8px;padding:9px 12px;border-radius:12px;background:color-mix(in srgb,var(--danger) 20%,transparent);border:1px solid var(--danger);font-size:13px;user-select:text;white-space:pre-wrap;word-break:break-word}

.dock{padding:8px 12px 10px;display:flex;flex-direction:column;gap:8px;border-top:1px solid var(--line)}
.todo{display:flex;gap:6px;align-items:center;overflow-x:auto;white-space:nowrap;font-size:12px;color:var(--muted)}
.todo button{flex:none;min-height:28px;font-size:12px;padding:0 11px;border-radius:99px}
.cta{display:flex;gap:8px}.cta button{flex:1}.cta select{flex:0 0 42%;font-size:13px}
.composer{display:flex;gap:4px;align-items:flex-end;padding:4px;border:1px solid var(--line);border-radius:26px;background:var(--s2)}
.composer:focus-within{border-color:var(--pri)}
.composer textarea{resize:none;min-height:40px;max-height:150px;border:0;background:transparent}
.composer button{min-height:40px;min-width:66px;border-radius:99px}
.composer button.attach{min-width:40px;width:40px;flex:none;padding:0;font-size:24px;line-height:1;border:0;background:transparent}
.tray{display:flex;gap:8px;flex-wrap:wrap}
.tray .it{position:relative;display:flex;align-items:center;gap:6px;padding:4px 32px 4px 4px;border:1px solid var(--line);border-radius:12px;background:var(--s1);max-width:100%}
.tray .it img{width:44px;height:44px;object-fit:cover;border-radius:8px}
.tray .it .nm,.atts .fchip{font-size:12px;max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tray .it .st{font-size:11px;color:var(--dim)}
.tray .it button{position:absolute;top:3px;right:3px;width:24px;height:24px;min-height:0;padding:0;border-radius:50%;background:var(--elev)}
.atts{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}.row.assistant .atts{justify-content:flex-start}
.atts img.thumb{max-width:150px;max-height:150px;border-radius:12px;object-fit:cover}
.atts .fchip{padding:4px 10px;border:1px solid var(--line);border-radius:99px}

.pane{flex:1;overflow-y:auto;padding:14px 12px;display:flex;flex-direction:column;gap:12px}
.pane>*{flex:none}
.foot{display:flex;gap:8px;padding:10px 12px;border-top:1px solid var(--line)}.foot button{flex:1}.foot button.primary{flex:1.7}
.hero{position:relative;overflow:hidden;min-height:190px;display:flex;flex-direction:column;justify-content:flex-end;gap:6px;padding:16px;border-radius:20px;border:1px solid var(--pri);
  background:linear-gradient(160deg,color-mix(in srgb,var(--pri) 45%,var(--elev)),var(--elev) 75%)}
.hero .av{position:absolute;right:6px;top:-34px;font:700 190px/1 var(--serif);color:var(--text);opacity:.11;pointer-events:none}
.hero b{font:700 30px/1.15 var(--serif);overflow-wrap:anywhere}
.hero p{margin:0;font:italic 14px/1.5 var(--serif);color:var(--muted);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.pills{display:flex;flex-wrap:wrap;gap:5px}.pills span{font-size:11.5px;padding:1px 9px;border-radius:99px;background:var(--s2)}
.tabs{display:flex;gap:4px;overflow-x:auto;flex:none;padding:8px;border-bottom:1px solid var(--line)}
.tabs button{flex:1 0 auto;min-height:34px;font-size:12.5px;padding:0 9px;border-radius:99px;background:transparent;color:var(--muted)}
.tabs button.on{background:var(--pri);border-color:var(--pri);color:var(--pri-c);font-weight:700}
.sec{display:flex;flex-direction:column;gap:12px}
.fw{display:flex;flex-direction:column;gap:7px;padding:12px;border-radius:16px;background:var(--s1);border:1px solid var(--line)}
.fw textarea,.fw input{border-color:transparent;background:var(--s1)}
.fh{display:flex;align-items:center;gap:6px}.fh .fl{flex:1;min-width:0;font:700 15px var(--serif)}.fh .tk{color:var(--dim);font-size:11.5px;white-space:nowrap}
.rw{display:flex;gap:6px}
.report{display:flex;flex-direction:column;gap:8px}
.issue{display:flex;gap:10px;align-items:center;padding:10px 12px;border-radius:14px;background:var(--tint)}.issue div{flex:1;min-width:0;font-size:13px}.issue b{display:block}
.bar2{display:flex;gap:8px;padding:8px 12px;border-bottom:1px solid var(--line)}.bar2 button{flex:1}
label.f{display:flex;flex-direction:column;gap:5px;color:var(--muted);font-size:12.5px}
h2{margin:8px 0 0;font:700 19px var(--serif)}h2:first-child{margin-top:0}
.tile{display:flex;gap:14px;align-items:center;text-align:left;padding:14px;border-radius:16px}
.tile svg{width:24px;height:24px;color:var(--pri)}.tile b{display:block}.tile small{display:block;color:var(--muted)}
.list{display:flex;flex-direction:column;gap:8px}
.item{display:flex;gap:6px;align-items:stretch}
.item .main{flex:1;text-align:left;padding:11px 14px;display:flex;flex-direction:column;gap:2px;min-width:0}
.item .main small{color:var(--dim)}.item .main.cur{border-color:var(--pri);background:var(--tint)}
.item .main span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.note,.total{color:var(--muted);font-size:12.5px}
input[type=checkbox]{width:auto;margin-top:3px;flex:none}
.chk{display:flex;gap:8px;align-items:flex-start;padding:9px 11px;border:1px solid var(--line);border-radius:12px;background:var(--s1)}
.chk .ct{display:flex;flex-direction:column;min-width:0}.chk .ct small{color:var(--dim);overflow-wrap:anywhere}
.preset{border:1px solid var(--line);border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:8px}
.hero.has-img{min-height:340px;background-size:cover;background-position:center top;color:#fff}.hero.has-img .av{display:none}.hero.has-img p,.hero.has-img .total{color:#ffffffd0}.hero.has-img .pills span{background:#0008}
.portrait{display:flex;flex-direction:column;gap:8px}.portrait .rw button{flex:1}

.refstrip{display:flex;gap:6px;align-items:center;overflow-x:auto;padding:2px 0}
.rpill{flex:none;display:inline-flex;align-items:center;gap:5px;min-height:26px;padding:0 10px;border-radius:99px;font-size:11.5px;background:var(--tint);border:1px solid color-mix(in srgb,var(--pri) 45%,transparent);color:var(--text)}
.rpill i{font-style:normal;font-size:10px;color:var(--dim)}
.rpill.style{background:color-mix(in srgb,#6ba3ea 18%,transparent);border-color:color-mix(in srgb,#6ba3ea 45%,transparent)}
.rpill.world{background:color-mix(in srgb,#59bf8c 18%,transparent);border-color:color-mix(in srgb,#59bf8c 45%,transparent)}
.rpill.contrast{background:color-mix(in srgb,#dfb15b 18%,transparent);border-color:color-mix(in srgb,#dfb15b 45%,transparent)}
.rpill.off{opacity:.48;border-style:dashed}
.rpill.add{background:transparent;border:1px dashed var(--line);color:var(--muted)}
.refadd{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.refadd button{padding:8px 6px;font-size:12px;border-style:dashed;min-height:36px}
.refcard{display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:16px;background:var(--s1);border:1px solid var(--line)}
.refcard.off{opacity:.62}
.refhead{display:flex;align-items:center;gap:8px}
.refhead .rav{width:30px;height:30px;flex:none;border-radius:8px;background:var(--tint);color:var(--pri);display:grid;place-items:center;font:700 15px var(--serif)}
.refhead .rm{flex:1;min-width:0}
.refhead .rm b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13.5px}
.refhead .rm small{color:var(--dim);font-size:11px}
.refhead input[type=checkbox]{margin:0}
.refaspects{display:flex;flex-wrap:wrap;gap:5px}
.refaspects button{min-height:26px;font-size:11.5px;padding:0 9px;border-radius:7px;background:transparent;color:var(--muted);border:1px solid var(--line)}
.refaspects button.on{background:var(--tint);border-color:var(--pri);color:var(--text);font-weight:600}
.reftoggles{display:flex;flex-direction:column;gap:6px}
.reftoggles label.chk{padding:6px 9px;font-size:12px}
.refacts{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.refacts button{min-height:30px;font-size:12px;padding:0 10px}
.refbudget{padding:10px 12px;border-radius:12px;background:var(--s1);border:1px solid var(--line);display:flex;flex-direction:column;gap:6px}
.refbudget .rowb{display:flex;justify-content:space-between;font-size:12px;color:var(--muted)}
.refbudget .bar{height:6px;border-radius:99px;background:var(--s2);overflow:hidden}
.refbudget .bar>i{display:block;height:100%;border-radius:99px;background:var(--pri);transition:width .2s}
.refbudget .bar>i.over{background:var(--danger)}
.refdrawer{padding:10px;border:1px solid var(--line);border-radius:12px;background:var(--s1);display:flex;flex-direction:column;gap:8px}
.pickchk{display:flex;gap:10px;align-items:center;padding:10px 12px;border:1px solid var(--line);border-radius:12px;background:var(--s1);cursor:pointer}
.refdna{display:flex;flex-direction:column;gap:6px;padding:8px 10px;border-radius:10px;background:var(--s2);border:1px solid var(--line)}
.refdna textarea{font-size:12.5px;line-height:1.45;min-height:92px}
.pickrole{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--muted)}
.pickrole select{flex:1;padding:6px 10px;font-size:12.5px}
.pickchk.dis{opacity:.48;cursor:default}
.pickchk input[type=checkbox]{margin:0}
.pickrow{display:flex;gap:10px;align-items:center;text-align:left;padding:7px 10px;width:100%}
.avimg{width:34px;height:34px;flex:none;border-radius:9px;object-fit:cover;object-position:center top;background:var(--tint);border:1px solid var(--line)}
.avfb{width:34px;height:34px;flex:none;border-radius:9px;background:var(--tint);color:var(--pri);display:grid;place-items:center;font:700 15px var(--serif);border:1px solid var(--line)}
.refhead .avimg{width:30px;height:30px;border-radius:8px}
.rpill .pav{width:18px;height:18px;border-radius:50%;object-fit:cover;object-position:center top;margin-left:-4px;flex:none}
.slot.has-img{padding:0;overflow:hidden;border-width:1px}
.slot img{width:100%;height:100%;object-fit:cover;object-position:center top;display:block}
.pickname{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.toast{position:absolute;left:12px;right:12px;bottom:76px;padding:10px 13px;border-radius:12px;background:var(--elev);border:1px solid var(--pri);box-shadow:0 8px 28px #0007;font-size:13px;z-index:5}
.toast.bad{border-color:var(--danger)}
@media (prefers-reduced-motion:reduce){.dots::after{animation:none;content:"..."}}
`;

const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS = {
  chat: svg('<path d="M4 5h16v11H9l-5 4z"/>'), card: svg('<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="2.5"/><path d="M8.5 17c.8-4 6.2-4 7 0"/>'),
  test: svg('<path d="M7 4l12 8-12 8z"/>'), lib: svg('<path d="M4 4v16M9 4v16M14 5l5 14"/>'), plus: svg('<path d="M12 5v14M5 12h14"/>'),
  gear: svg('<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>'),
};
const tile = (id, icon, title, text) => `<button class="tile" id="${id}"${id === "hist" ? " hidden" : ""}>${ICONS[icon]}<div><b>${title}</b><small>${text}</small></div></button>`;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const md = (s) => esc(s || "")
  .replace(/`([^`\n]+)`/g, "<code>$1</code>")
  .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
  .replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?:;]|$)/g, "$1<em>$2</em>");
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const fmtDate = (ts) => { try { return new Date(ts).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }); } catch { return ""; } };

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
          q = data.indexOf(0, q) + 1; // language tag
          q = data.indexOf(0, q) + 1; // translated keyword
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
const TEXT_EXT = /\.(txt|md|markdown|json|csv|tsv|html?|xml|ya?ml|log|ini|toml|js|py|srt|vtt)$/i;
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
  if (u[0] === 0x50 && u[1] === 0x4b) { // zip / charx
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
  ["blend", "Blend / inspire", "Remix vibes & traits into an original character without copying names or lines."],
  ["style", "Style / format only", "Mirror structure, cadence, and density only. Ignores who the character is."],
  ["world", "Shared world / cast", "Keep setting, factions, and tone compatible for a distinct person in the same world."],
  ["contrast", "Contrast / foil", "Deliberately push opposite to highlighted traits for a rival or foil."],
];
const REF_ASPECTS = ["looks", "psychology", "voice", "scenario", "structure", "world"];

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
  <div class="app" id="app">
    <header><span class="slot" id="slot" aria-hidden="true">?</span><div class="title"><b id="hname">New character</b><span id="hsub">Draft</span></div>
      <button class="icon ghost" id="new" aria-label="New character">${ICONS.plus}</button><button class="icon ghost" id="gear" aria-label="Settings">${ICONS.gear}</button>
      <button class="ghost" id="close" ${docked ? "hidden" : ""}>Close</button></header>
    <main id="chat">
      <div class="log" id="log"></div>
      <div class="err" id="err" hidden></div>
      <div class="dock">
        <div class="refstrip" id="refstrip" hidden></div>
        <div class="progress" id="progress" hidden></div>
        <div class="cta"><select id="preset" hidden></select><button class="primary" id="finalize">Plan card</button></div>
        <div class="tray" id="tray" hidden></div>
        <div class="composer"><button class="attach" id="attach" title="Attach photos or files" aria-label="Attach photos or files">+</button><textarea id="input" rows="1" placeholder="Describe your idea..."></textarea><button class="primary" id="send">Send</button></div>
        <input type="file" id="filein" multiple hidden>
      </div>
    </main>
    <main id="pickview" hidden><div class="pane"><h2 id="picktitle">Revise an existing character</h2><input id="q" placeholder="Search characters..."><div class="pickrole" id="pickrolebox" hidden><span>Role:</span><select id="pickrole">${REF_ROLES.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></div><div class="list" id="plist"></div></div>
      <div class="foot"><button id="pickback">Back</button><button class="primary" id="pickgo" hidden>Add selected</button></div></main>
    <main id="draftsview" hidden><div class="pane"><h2>Your drafts</h2><div class="list" id="dlist"></div></div>
      <div class="foot"><button id="draftsback">Back</button><button class="primary" id="draftnew">New draft</button></div></main>
    <main id="importview" hidden><div class="pane"><h2>Import a card</h2>
      <div class="note">Upload a card file (PNG, JSON or .charx) or a text file, or paste a character description. The card opens in the editor, and you can keep refining it by chatting.</div>
      <input type="file" id="file">
      <h2>Or paste text</h2><textarea id="paste" rows="9" placeholder="Paste a character description, bio, or notes..."></textarea></div>
      <div class="foot"><button id="impback">Back</button><button class="primary" id="impgo">Convert text to card</button></div></main>
    <main id="histview" hidden><div class="pane"><h2>Previous versions</h2><div class="note">Each update saves the version it replaced. Restoring also saves the current version first.</div><div class="list" id="hlist"></div></div>
      <div class="foot"><button id="histback">Back</button></div></main>
    <main id="setview" hidden><div class="pane" id="setfields"></div>
      <div class="foot"><button id="setback">Cancel</button><button id="setreset">Reset prompts</button><button class="primary" id="setsave">Save</button></div></main>
    <main id="cardview" hidden><div class="tabs" id="tabs"></div><div class="pane" id="fields"></div>
      <div class="foot" id="cfoot"><button id="dl">Download</button><button class="primary" id="save">Save</button></div></main>
    <main id="testview" hidden><div class="bar2"><button id="trestart">Restart</button><button id="stress">Stress test</button></div><div class="log" id="tlog"></div>
      <div class="dock"><div class="composer"><textarea id="tin" rows="1" placeholder="Say something to the character..."></textarea><button class="primary" id="tsend">Send</button></div></div></main>
    <main id="libview" hidden><div class="pane">
      ${tile("drafts", "card", "Your drafts", "Pick up where you left off")}
      ${tile("pick", "chat", "Revise a character", "Improve one you already have")}
      ${tile("imp", "plus", "Import a card", "PNG, JSON, .charx or pasted text")}
      ${tile("refs", "card", "Character references", "Blend, contrast, or borrow style from existing cards")}
      ${tile("npcs", "plus", "NPCs", "Make side characters for the story")}
      ${tile("review", "test", "Review a real chat", "Find where the character drifted and fix the card")}
      ${tile("hist", "lib", "Version history", "Restore an earlier version")}</div></main>
    <main id="reviewview" hidden><div class="pane" id="reviewpane"></div></main>
    <main id="npcview" hidden><div class="pane" id="npcpane"></div></main>
    <main id="refsview" hidden><div class="pane" id="refspane"></div><input type="file" id="reffile" hidden>
      <div class="foot"><button id="refsback">Back</button><button class="primary" id="refschat">Back to chat</button></div></main>
    <nav id="nav">${[["chat", "Chat"], ["card", "Card"], ["test", "Test"], ["lib", "Library"]].map(([k, l]) => `<button id="nav_${k}">${ICONS[k]}<span>${l}</span></button>`).join("")}</nav>
  </div>`;

  let fab = null;
  if (docked) { tab.root.style.height = "100%"; tab.root.appendChild(host); }
  else {
    host.style.cssText = "position:fixed;right:0;bottom:0;width:min(440px,100vw);height:min(680px,100dvh);z-index:2147483001;display:none;background:var(--lumiverse-bg,#13161b);border:1px solid var(--lumiverse-border,#333);border-radius:14px 14px 0 0;overflow:hidden";
    fab = document.createElement("button");
    fab.textContent = "Card Forge";
    fab.style.cssText = "position:fixed;right:14px;bottom:14px;z-index:2147483000;padding:10px 14px;border-radius:999px;cursor:pointer";
    document.body.append(host, fab);
  }
  const $ = (id) => root.getElementById(id);

  let pending = [], messages = [], busy = false, busyKind = "", live = { text: "", reasoning: "" }, card = null, editing = null,
      screen = "chat", cfg = null, errorRaw = "", errorText = "", characters = null, drafts = [], currentDraft = "", presets = [], activePreset = "",
      backups = null, presetBlocks = null, presetTimer = 0, testMsgs = [], testBusy = false, testLive = { text: "", reasoning: "" }, tokenTimer = 0;
  const thinkOpen = {}, prevVals = {}, fieldBusy = {};
  const picked = new Set();
  const refPick = new Set();
  const refBusy = {};
  const refDna = {}; // `${draft}:${refId}` -> { open, loaded, loading, text, dnaAt }
  let refs = [], refCap = 4000, refInterviewCap = 1500, refPreview = null, refNoteTimer = 0, refAddOpen = false, refPasteName = "", refPasteText = "", pickMode = "edit";
  let pickedFor = "", voices = null, stage = "", report = null, checking = false, npcs = null, npcTimer = 0, npcIdea = "", npcChat = "", portrait = null, portraitFor = "", portraitWish = "", painting = false, chats = null, chatsError = "", chosenChat = null, reviewStatus = "", fixing = null, fixedKeys = [], stressRows = null, savedId = null, cardDirty = false, cardDraft = "", syncTimer = 0, activeTab = "Basics";

  const mkBtn = (label, fn, cls) => { const b = el("button", cls || "", label); b.onclick = fn; return b; };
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
    toast.t = setTimeout(() => t.remove(), 7000);
  }

  // Two taps for anything that destroys work.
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
    screen = name;
    for (const s of SCREENS) $(s === "chat" ? "chat" : s + "view").hidden = s !== name;
    const active = name === "set" ? "" : ["chat", "card", "test"].includes(name) ? name : "lib";
    for (const k of ["chat", "card", "test", "lib"]) $("nav_" + k).classList.toggle("on", k === active);
  }

  const writingLabel = () => (stage || "Writing the card") + (live.text ? ` (${live.text.length} characters)` : "");
  const voicesShown = () => !busy && voices?.draft === currentDraft && !!messages[messages.length - 1]?.brief;
  function write(voice) {
    errorText = errorRaw = ""; voices = null;
    send({ type: "finalize", presetId: $("preset").value, voice });
  }
  function prefill(text) { const i = $("input"); i.value = text; grow(i, 150); i.focus(); }

  // ---------- chat ----------
  function thinkBlock(key, text, open) {
    const d = el("details", "think");
    d.open = key in thinkOpen ? thinkOpen[key] : open;
    d.appendChild(el("summary", "", "Thinking"));
    d.appendChild(el("div", "tt", text));
    d.addEventListener("toggle", () => { thinkOpen[key] = d.open; });
    return d;
  }
  function copyText(t) { try { navigator.clipboard.writeText(t).then(() => toast("Copied.")); } catch { toast("Copy failed.", true); } }

  function renderChat() {
    const log = $("log");
    const near = log.scrollHeight - log.scrollTop - log.clientHeight < 90;
    const prev = log.scrollTop;
    log.textContent = "";
    const typing = busy && ["reply", "finalize", "voices"].includes(busyKind);
    renderRefStrip();
    if (!messages.length && !typing) {
      const h = el("div", "hint");
      h.appendChild(el("div", "blank", editing ? editing.name.charAt(0).toUpperCase() : "?"));
      h.appendChild(el("b", "", editing ? (editing.imported ? `Imported "${editing.name}"` : `Revising "${editing.name}"`) : "Describe your character"));
      h.appendChild(document.createTextNode(editing
        ? "Tell me what to change, or ask for ideas to improve it. When you're done, generate the updated card."
        : "Even one sentence is enough. I'll ask questions until it's ready, then you can plan the card."));
      const starters = el("div", "starters");
      for (const t of editing ? ["Suggest what to improve", "Make the first message stronger", "Give the personality more depth"]
        : ["A rival who secretly respects me", "A grumpy innkeeper with a hidden past", "Surprise me with three concepts"])
        starters.appendChild(mkBtn(t, () => prefill(t)));
      if (!refs.length) starters.appendChild(mkBtn("Start from character references...", () => openRefs()));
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
          acts.appendChild(last ? mkBtn("Edit", edit) : armBtn("Edit", edit, "", "Tap again (removes later messages)"));
          if (last) acts.appendChild(mkBtn("Retry", () => send({ type: "retry" })));
        } else {
          acts.appendChild(mkBtn("Copy", () => copyText(sp.body)));
          if (last) {
            if (m.swipes > 1) {
              const p = mkBtn("<", () => send({ type: "swipe", dir: -1 })); p.disabled = m.swipe <= 0;
              const n = mkBtn(">", () => send({ type: "swipe", dir: 1 })); n.disabled = m.swipe >= m.swipes - 1;
              acts.append(p, el("span", "sw", `${m.swipe + 1}/${m.swipes}`), n);
            }
            acts.appendChild(mkBtn("New version", () => send({ type: "retry" })));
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
        if (last && m.brief) row.appendChild(el("div", "note", "Check the plan. Type any corrections, or tap Write the card."));
      }
      log.appendChild(row);
    });
    if (typing) {
      const row = el("div", "row assistant");
      if ((busyKind === "reply" || busyKind === "finalize") && live.reasoning) { const t = thinkBlock("live", live.reasoning, !live.text); t.lastChild.id = "livethink"; row.appendChild(t); }
      const b = el("div", "bubble assistant");
      if (busyKind === "finalize") {
        b.textContent = writingLabel();
        b.classList.add("dots");
      } else if (busyKind === "voices") { b.textContent = "Writing voice samples"; b.classList.add("dots"); }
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
    if (busy) { sb.textContent = "Stop"; sb.className = "stop"; sb.disabled = false; }
    else { sb.textContent = "Send"; sb.className = "primary"; sb.disabled = false; }
    $("finalize").textContent = messages[messages.length - 1]?.brief ? (voicesShown() && voices.list.length ? "Skip voice and write" : "Write the card") : editing || card ? "Plan changes" : "Plan card";
    const done = [...messages].reverse().map((m) => m.role === "assistant" ? splitSug(m.content).done : null).find((x) => x !== null);
    const pr = $("progress");
    pr.hidden = done === undefined;
    pr.textContent = "";
    if (done !== undefined) {
      const open = PARTS.filter((p) => !done.includes(p.toLowerCase()));
      const todo = el("div", "todo");
      todo.appendChild(el("span", "", open.length ? `${PARTS.length - open.length} of ${PARTS.length} decided. Still open:` : "Everything is decided. Ready to plan."));
      for (const p of open) todo.appendChild(mkBtn(p, () => prefill(`Let's work on the ${p.toLowerCase()}.`)));
      pr.append(todo);
    }
    $("finalize").disabled = busy || messages.length === 0;
    const name = card?.name || editing?.name || "";
    const decided = done ? PARTS.filter((p) => done.includes(p.toLowerCase())).length : 0;
    $("hname").textContent = name || "New character";
    const slotPic = portrait || editing?.avatar || "";
    const slotEl = $("slot");
    slotEl.classList.toggle("has-img", !!slotPic);
    if (slotPic) {
      slotEl.textContent = "";
      const si = document.createElement("img");
      si.src = slotPic; si.alt = ""; si.loading = "lazy";
      si.onerror = () => { slotEl.classList.remove("has-img"); slotEl.textContent = name ? name.charAt(0).toUpperCase() : "?"; };
      slotEl.appendChild(si);
    } else slotEl.textContent = name ? name.charAt(0).toUpperCase() : "?";
    $("slot").style.setProperty("--fill", `${card ? 100 : Math.round((decided / PARTS.length) * 100)}%`);
    $("hsub").textContent = editing ? (editing.imported ? "Imported card" : "Revising") : card ? "Card ready" : decided ? `${decided} of ${PARTS.length} parts decided` : "Draft";
    $("nav_card").classList.toggle("has", !!card);
    $("hist").hidden = !(editing?.id || savedId);
    $("impgo").textContent = busy && busyKind === "import" ? "Stop" : "Convert text to card";
    $("impgo").disabled = busy && busyKind !== "import";

    const ps = $("preset");
    ps.hidden = !presets.length;
    ps.textContent = "";
    ps.appendChild(Object.assign(el("option", "", "Style: none"), { value: "" }));
    for (const p of presets) ps.appendChild(Object.assign(el("option", "", p.name), { value: p.id }));
    ps.value = presets.some((p) => p.id === activePreset) ? activePreset : "";
  }

  // While text streams in, update only the growing bubble instead of redrawing the chat.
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
      h.append(el("div", "blank", "?"), el("b", "", "No card yet"), el("div", "", "Describe your character in Chat, then tap Plan card."), mkBtn("Go to chat", () => show("chat"), "primary"));
      box.appendChild(h);
      return;
    }
    const hero = el("div", "hero"), av = el("span", "av"), nm = el("b"), pills = el("div", "pills");
    av.setAttribute("aria-hidden", "true");
    const setName = (v) => { nm.textContent = v || "Unnamed character"; av.textContent = (v || "?").trim().charAt(0).toUpperCase() || "?"; };
    setName(card.name);
    for (const t of (card.tags || []).slice(0, 5)) pills.appendChild(el("span", "", t));
    const tot = el("div", "total", "Counting tokens...");
    tot.id = "total";
    hero.append(av, nm, el("p", "", (card.personality || card.description || "").replaceAll("{{char}}", card.name || "They").slice(0, 220)), pills, tot);
    box.appendChild(hero);
    hero.id = "hero";
    const pbox = el("div", "portrait"); pbox.id = "portraitbox";
    box.appendChild(pbox);
    const rep_ = el("div", "report"); rep_.id = "report";
    box.appendChild(rep_);
    box.appendChild(mkBtn("NPCs (side characters)", openNpcs));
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
        if (rows > 1) { input.rows = rows; }
        input.dataset.key = key;
        if (key === "name") input.addEventListener("input", () => setName(input.value));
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
        w.appendChild(head);
        w.appendChild(input);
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
  }

  const fieldName = (k) => SECTIONS.flatMap((x) => x[1]).find((f) => f[0] === k)?.[1].replace(/ \(.*/, "") || k;
  function renderReport() {
    const box = $("report");
    if (!box) return;
    box.textContent = "";
    const check = mkBtn(checking ? "Checking the card..." : "Check card quality", () => {
      checking = true; renderReport();
      send({ type: "checkup", card: readCard(), draft: cardDraft });
    });
    check.disabled = checking;
    box.appendChild(check);
    if (fixing) {
      box.appendChild(el("div", "note", `Fixing ${fixing.n} of ${fixing.total}...`));
      box.appendChild(mkBtn("Stop", () => send({ type: "stop" }), "stop"));
      return;
    }
    if (!report || report.draft !== cardDraft) return;
    const open = report.issues.filter((i) => root.querySelector(`[data-key="${i.field}"]`));
    if (open.length > 1) box.appendChild(mkBtn(`Fix all ${open.length}`, () => {
      fixing = { n: 1, total: new Set(open.map((i) => i.field)).size };
      fixedKeys = [];
      send({ type: "fix_all", issues: open, values: readStrings() });
      renderReport();
    }, "primary"));
    if (fixedKeys.length) box.appendChild(mkBtn("Undo all fixes", () => {
      for (const k of fixedKeys) root.querySelector(`[data-undo="${k}"]`)?.click();
      fixedKeys = []; renderReport();
    }));
    if (report.summary) box.appendChild(el("div", "note", report.summary));
    if (report.error) box.appendChild(el("div", "note", report.error));
    else if (!report.issues.length && report.full) box.appendChild(el("div", "note", "No problems found."));
    for (const issue of report.issues) {
      if (!root.querySelector(`[data-key="${issue.field}"]`)) continue;
      const row = el("div", "issue"), text = el("div");
      text.append(el("b", "", fieldName(issue.field)), el("span", "", issue.problem));
      row.append(text, mkBtn("Fix", () => {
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
    const box = $("portraitbox"), hero = $("hero");
    if (!box || !hero) return;
    const heroPic = portrait || editing?.avatar || "";
    hero.classList.toggle("has-img", !!heroPic);
    hero.style.backgroundImage = heroPic ? `linear-gradient(transparent 45%, #000d), url("${heroPic}")` : "";
    box.textContent = "";
    if (painting) {
      box.append(el("div", "note dots", "Painting the portrait"), mkBtn("Stop", () => send({ type: "stop" }), "stop"));
      return;
    }
    const file = el("input"); file.type = "file"; file.accept = "image/*"; file.hidden = true;
    file.onchange = async () => {
      if (!file.files[0]) return;
      try { send({ type: "set_portrait", draft: cardDraft, url: await shrink(file.files[0]) }); }
      catch { toast("Could not read that picture.", true); }
    };
    const wish = el("input"); wish.placeholder = "Art style or details (optional)"; wish.value = portraitWish;
    wish.oninput = () => { portraitWish = wish.value; };
    const row = el("div", "rw");
    row.append(mkBtn(portrait ? "Change picture" : "Upload picture", () => file.click()),
      mkBtn(portrait ? "Generate again" : "Generate", () => { painting = true; renderPortrait(); send({ type: "gen_portrait", card: readCard(), extra: portraitWish }); }));
    box.append(row, wish, file);
    if (portrait) {
      box.appendChild(el("div", "note", `Tap ${editing?.id || savedId ? "Update" : "Save"} to put this on the character. It replaces the current picture, and History doesn't keep old ones.`));
      box.appendChild(armBtn("Remove picture", () => send({ type: "set_portrait", draft: cardDraft, url: "" }), "ghost"));
    } else if (editing?.avatar) {
      box.appendChild(el("div", "note", "Showing current library avatar. Upload or generate a picture to replace it."));
    }
  }

  // ---------- chat review ----------
  function renderReview() {
    const box = $("reviewpane");
    box.textContent = "";
    box.appendChild(el("h2", "", "Review a real chat"));
    if (busy && busyKind === "review") {
      box.append(el("div", "note", reviewStatus || "Working..."), mkBtn("Stop", () => send({ type: "stop" }), "stop"));
      return;
    }
    if (!(editing?.id || savedId)) {
      box.append(el("div", "note", "First open the character you want to review, then come back here."), mkBtn("Choose a character", () => $("pick").click(), "primary"));
      return;
    }
    if (chats === null) { box.appendChild(el("div", "note", "Looking for chats...")); return; }
    if (chatsError) box.appendChild(el("div", "note", chatsError));
    else if (!chats.length) box.appendChild(el("div", "note", "This character has no chats yet."));
    for (const c of chats) {
      const b = mkBtn("", () => { chosenChat = c.id; renderReview(); }, "tile");
      const text = el("div");
      text.append(el("b", "", `${chosenChat === c.id ? "✓ " : ""}${c.name || "Untitled chat"}`), el("small", "", new Date(c.updated * 1000).toLocaleDateString()));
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
    hidRow.append(hid, hidText);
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
      const card = el("div", "fw");
      for (const [key, rows] of [["name", 1], ["keys", 1], ["content", 6]]) {
        const inp = rows > 1 ? el("textarea") : el("input");
        if (rows > 1) inp.rows = rows;
        inp.value = key === "keys" ? [].concat(n.keys).join(", ") : n[key];
        inp.setAttribute("aria-label", key === "keys" ? "Trigger words" : key);
        inp.disabled = n.saved;
        inp.oninput = () => { n[key] = inp.value; keep(); };
        if (key === "keys") card.appendChild(el("div", "note", "Trigger words"));
        card.appendChild(inp);
      }
      const row = el("div", "rw");
      row.append(mkBtn("Make full card", () => { send({ type: "npc_card", npc: n }); show("chat"); }, "mini"),
        armBtn("Remove", () => { npcs.splice(i, 1); clearTimeout(npcTimer); send({ type: "update_npcs", draft, list: npcs }); renderNpcs(); }, "mini"));
      if (n.saved) row.appendChild(el("span", "note", "Saved. Edit it in Lumiverse."));
      card.appendChild(row);
      box.appendChild(card);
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
    for (const r of refs) {
      const b = mkBtn("", openRefs, `rpill ${r.role}${r.enabled ? "" : " off"}`);
      if (r.avatar) b.appendChild(avatarEl(r.name, r.avatar, "pav", ""));
      b.append(el("span", "", r.name), el("i", "", r.useDna && r.hasDna ? "dna" : r.role));
      strip.appendChild(b);
    }
    if (refs.length < 5) strip.appendChild(mkBtn("+ Ref", openRefs, "rpill add"));
  }

  function openRefs() {
    refAddOpen = false;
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
    box.appendChild(el("h2", "", "Character references"));
    box.appendChild(el("div", "note", "Pin up to 5 characters to guide this draft. Snapshots stay attached independently of chat messages and are never injected into Test chat."));

    const addBar = el("div", "refadd");
    const bLib = mkBtn("+ Library", () => {
      pickMode = "ref"; refPick.clear(); characters = null; $("q").value = "";
      $("picktitle").textContent = "Add character references";
      $("pickrolebox").hidden = false;
      $("pickgo").hidden = false; $("pickgo").textContent = "Add selected";
      $("pickgo").disabled = true;
      renderPicker(); show("pick"); send({ type: "list_characters" });
    });
    const bFile = mkBtn("+ Card file", () => $("reffile").click());
    const bDraft = mkBtn("+ Draft / text", () => { refAddOpen = !refAddOpen; renderRefs(); });
    if (refs.length >= 5) { bLib.disabled = bFile.disabled = bDraft.disabled = true; }
    addBar.append(bLib, bFile, bDraft);
    box.appendChild(addBar);

    if (refAddOpen && refs.length < 5) {
      const dr = el("div", "refdrawer");
      const otherDrafts = drafts.filter((d) => d.id !== currentDraft && !refs.some((r) => r.source?.kind === "draft" && r.source?.id === d.id));
      if (otherDrafts.length) {
        dr.appendChild(el("div", "note", "From another draft (must already have a card):"));
        for (const d of otherDrafts.slice(0, 8)) {
          dr.appendChild(mkBtn(d.title || "Draft", () => {
            send({ type: "add_ref", source: { kind: "draft", id: d.id, name: d.title } });
            refAddOpen = false;
          }, "mini"));
        }
      }
      dr.appendChild(el("div", "note", "Or paste character notes / bio:"));
      const nm = document.createElement("input"); nm.placeholder = "Reference name (e.g. Old concept)"; nm.value = refPasteName;
      nm.oninput = () => { refPasteName = nm.value; };
      const ta = document.createElement("textarea"); ta.rows = 4; ta.placeholder = "Paste appearance, personality, voice notes..."; ta.value = refPasteText;
      ta.oninput = () => { refPasteText = ta.value; };
      dr.append(nm, ta, mkBtn("Add pasted reference", () => {
        if (!ta.value.trim()) { toast("Paste some text first.", true); return; }
        send({ type: "add_ref", source: { kind: "text", name: nm.value.trim() || "Pasted reference", text: ta.value } });
        refPasteName = ""; refPasteText = ""; refAddOpen = false;
      }, "primary"));
      box.appendChild(dr);
    }

    if (!refs.length) {
      box.appendChild(el("div", "note", "No references yet. Add one from your Lumiverse library, upload a card file, or paste notes."));
      return;
    }

    for (const r of refs) {
      const cardEl = el("div", "refcard" + (r.enabled ? "" : " off"));
      const head = el("div", "refhead");
      const av = avatarEl(r.name, r.avatar, "avimg", "rav");
      const meta = el("div", "rm");
      const srcLabel = r.source?.kind === "library" ? "Library" : r.source?.kind === "draft" ? "Draft" : r.source?.kind === "text" ? "Pasted" : "File";
      const tok = refPreview?.draft === currentDraft && r.id in (refPreview.perRef || {}) ? refPreview.perRef[r.id] : r.tokens;
      meta.append(el("b", "", r.name), el("small", "", `${srcLabel} · ~${tok || 0} tok${r.useDna && r.hasDna ? " · DNA" : ""}`));
      const en = document.createElement("input"); en.type = "checkbox"; en.checked = r.enabled !== false;
      en.title = "Enable or pause this reference";
      en.setAttribute("aria-label", `Use ${r.name}`);
      en.onchange = () => send({ type: "update_ref", id: r.id, patch: { enabled: en.checked } });
      head.append(av, meta, en);
      cardEl.appendChild(head);

      const roleSel = document.createElement("select");
      for (const [val, label] of REF_ROLES) roleSel.appendChild(Object.assign(el("option", "", label), { value: val }));
      roleSel.value = r.role || "blend";
      roleSel.onchange = () => send({ type: "update_ref", id: r.id, patch: { role: roleSel.value } });
      const roleInfo = REF_ROLES.find((x) => x[0] === r.role)?.[2] || "";
      cardEl.append(field("How to use it", roleSel), el("div", "note", roleInfo));

      const aspRow = el("div", "refaspects");
      for (const a of REF_ASPECTS) {
        const active = (r.aspects || []).includes(a);
        const ab = mkBtn(a, () => {
          const next = active ? r.aspects.filter((x) => x !== a) : [...(r.aspects || []), a];
          send({ type: "update_ref", id: r.id, patch: { aspects: next } });
        }, active ? "on" : "");
        ab.setAttribute("aria-pressed", String(active));
        aspRow.appendChild(ab);
      }
      cardEl.appendChild(aspRow);

      const toggles = el("div", "reftoggles");
      const loreLbl = el("label", "chk");
      const loreCb = document.createElement("input"); loreCb.type = "checkbox"; loreCb.checked = !!r.includeLorebook;
      loreCb.disabled = !r.loreCount && !r.includeLorebook;
      loreCb.onchange = () => send({ type: "update_ref", id: r.id, patch: { includeLorebook: loreCb.checked } });
      const loreTxt = el("div", "ct");
      loreTxt.append(el("span", "", `Include lorebook (${r.loreCount || 0} entries)`),
        el("small", "", r.loreCount ? (r.role === "world" ? "Recommended for shared-world refs." : "Off by default to save tokens.") : "No attached or embedded lorebook entries found."));
      loreLbl.append(loreCb, loreTxt);
      toggles.appendChild(loreLbl);

      const dnaKey = `${currentDraft}:${r.id}`;
      const dnaSt = refDna[dnaKey];
      if (r.hasDna) {
        const dnaLbl = el("label", "chk");
        const dnaCb = document.createElement("input"); dnaCb.type = "checkbox"; dnaCb.checked = !!r.useDna;
        dnaCb.onchange = () => send({ type: "update_ref", id: r.id, patch: { useDna: dnaCb.checked } });
        const dnaTxt = el("div", "ct");
        dnaTxt.append(el("span", "", "Use distilled DNA summary"),
          el("small", "", "Compact ~200-token digest instead of raw aspect slices."));
        dnaLbl.append(dnaCb, dnaTxt);
        toggles.appendChild(dnaLbl);
      }
      cardEl.appendChild(toggles);

      if (r.hasDna && dnaSt?.open) {
        const dbox = el("div", "refdna");
        if (dnaSt.loading && !dnaSt.loaded) {
          dbox.appendChild(el("div", "note", "Loading DNA..."));
        } else {
          const ta = document.createElement("textarea");
          ta.rows = 6;
          ta.dataset.refdna = r.id;
          ta.placeholder = "Distilled DNA summary...";
          ta.value = keepDna?.id === r.id ? keepDna.val : (dnaSt.text || "");
          ta.oninput = () => { dnaSt.text = ta.value; };
          const rowd = el("div", "refacts");
          const saveDna = mkBtn("Save DNA", () => send({ type: "save_ref_dna", id: r.id, dna: ta.value }), "primary");
          saveDna.disabled = !!refBusy[r.id];
          rowd.append(saveDna, mkBtn("Close", () => { dnaSt.open = false; renderRefs(); }, "ghost"));
          dbox.append(ta, rowd);
        }
        cardEl.appendChild(dbox);
      }

      const noteIn = document.createElement("input");
      noteIn.dataset.refnote = r.id;
      noteIn.placeholder = "Note: what to borrow or avoid...";
      noteIn.value = keepNote?.id === r.id ? keepNote.val : (r.note || "");
      noteIn.oninput = () => {
        clearTimeout(refNoteTimer);
        refNoteTimer = setTimeout(() => send({ type: "update_ref", id: r.id, patch: { note: noteIn.value } }), 450);
      };
      cardEl.appendChild(noteIn);

      const acts = el("div", "refacts");
      const distBusy = !!refBusy[r.id];
      const distBtn = mkBtn(distBusy ? "Distilling..." : (r.hasDna ? "Re-distill DNA" : "Distill DNA"), () => {
        if (distBusy) return;
        send({ type: "distill_ref", id: r.id });
      });
      distBtn.disabled = distBusy || (busy && busyKind !== "ref");
      acts.appendChild(distBtn);
      if (distBusy) acts.appendChild(mkBtn("Stop", () => send({ type: "stop" }), "stop"));
      if (r.hasDna) {
        const viewBtn = mkBtn(dnaSt?.open ? "Hide DNA" : "View / edit DNA", () => {
          const cur = refDna[dnaKey] || (refDna[dnaKey] = { open: false, loaded: false, loading: false, text: "", dnaAt: null });
          cur.open = !cur.open;
          if (cur.open && !cur.loaded && !cur.loading) {
            cur.loading = true;
            send({ type: "get_ref_dna", id: r.id });
          }
          renderRefs();
        });
        acts.appendChild(viewBtn);
      }
      if (r.source?.kind === "library" || r.source?.kind === "draft") {
        const refBtn = mkBtn("Refresh", () => send({ type: "refresh_ref", id: r.id }));
        refBtn.disabled = distBusy;
        acts.appendChild(refBtn);
      }
      const remBtn = armBtn("Remove", () => send({ type: "remove_ref", id: r.id }), "ghost");
      remBtn.disabled = distBusy;
      acts.appendChild(remBtn);
      cardEl.appendChild(acts);
      box.appendChild(cardEl);
    }

    const total = refPreview?.draft === currentDraft
      ? refPreview.total
      : refs.filter((r) => r.enabled).reduce((n, r) => n + (r.tokens || 0), 0);
    const cap = refPreview?.cap || refCap;
    const pct = Math.min(100, Math.round((total / Math.max(1, cap)) * 100));
    const bud = el("div", "refbudget");
    const rowb = el("div", "rowb");
    rowb.append(el("span", "", "Active reference budget"), el("b", "", `${refPreview?.approximate ? "~" : ""}${total} / ${cap} tok`));
    const bar = el("div", "bar");
    const fill = document.createElement("i");
    fill.style.width = pct + "%";
    if (total > cap) fill.className = "over";
    bar.appendChild(fill);
    bud.append(rowb, bar, el("div", "note", total > cap
      ? `Over the ~${cap} token cap — raw slices will be trimmed automatically. Distill DNA or untick aspects to keep full fidelity.`
      : `Chat turns cap raw references at ~${refInterviewCap} tokens; Plan and Finalize get up to ~${cap} tokens.`));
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
      if (shown.length > 200) list.appendChild(el("div", "note", `Showing first 200 of ${shown.length} characters — type to filter.`));
      return;
    }
    for (const c of shown.slice(0, 200)) {
      const b = mkBtn("", () => { send({ type: "edit_character", id: c.id }); show("chat"); }, "pickrow");
      b.append(avatarEl(c.name, c.avatar), el("span", "pickname", c.name));
      list.appendChild(b);
    }
    if (shown.length > 200) list.appendChild(el("div", "note", `Showing first 200 of ${shown.length} characters — type to filter.`));
  }
  function renderDrafts() {
    const list = $("dlist");
    list.textContent = "";
    const items = [...drafts].sort((a, b) => b.updated - a.updated);
    for (const d of items) {
      const row = el("div", "item");
      const main = el("button", "main" + (d.id === currentDraft ? " cur" : ""));
      main.appendChild(el("span", "", d.title || "New card"));
      main.appendChild(el("small", "", (d.id === currentDraft ? "Open now · " : "") + fmtDate(d.updated)));
      main.onclick = () => { if (d.id !== currentDraft) send({ type: "switch_draft", id: d.id }); show("chat"); };
      const del = armBtn("Delete", () => { send({ type: "delete_draft", id: d.id }); }, "ghost");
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
      const main = el("div", "main"); main.style.border = "1px solid var(--border)"; main.style.borderRadius = "10px";
      main.appendChild(el("span", "", b.name || "(unnamed)")); main.appendChild(el("small", "", fmtDate(b.ts)));
      row.append(main, mkBtn("Restore", () => send({ type: "restore_backup", charId: editing?.id || savedId, ts: b.ts }), "primary"));
      list.appendChild(row);
    }
  }

  // ---------- test chat ----------
  function renderTest() {
    const log = $("tlog");
    const near = log.scrollHeight - log.scrollTop - log.clientHeight < 90;
    log.textContent = "";
    $("stress").disabled = testBusy;
    if (stressRows) {
      for (const r of stressRows) {
        log.appendChild(el("div", "note", r.label));
        for (const [role, text] of [["user", r.line], ["assistant", r.content]]) {
          const row = el("div", "row " + role), b = el("div", "bubble " + role);
          b.innerHTML = md(text); row.appendChild(b); log.appendChild(row);
        }
      }
      if (testBusy) log.appendChild(el("div", "note dots", "Testing"));
      $("tsend").textContent = testBusy ? "Stop" : "Send"; $("tsend").className = testBusy ? "stop" : "primary";
      return;
    }
    if (!testMsgs.length && !testBusy) log.appendChild(Object.assign(el("div", "hint"), { textContent: "Say something to see how the character responds." }));
    testMsgs.forEach((m, i) => {
      const row = el("div", "row " + m.role);
      if (m.reasoning) row.appendChild(thinkBlock("t" + i, m.reasoning, false));
      const b = el("div", "bubble " + m.role); b.innerHTML = md(m.content); row.appendChild(b);
      if (!testBusy && m.role === "assistant" && i === testMsgs.length - 1 && i > 0) {
        const acts = el("div", "acts");
        acts.appendChild(mkBtn("Regenerate", () => { testMsgs.pop(); testRun(); }));
        row.appendChild(acts);
      }
      log.appendChild(row);
    });
    if (testBusy) {
      const row = el("div", "row assistant");
      if (testLive.reasoning) { const t = thinkBlock("tlive", testLive.reasoning, !testLive.text); t.lastChild.id = "tlivethink"; row.appendChild(t); }
      const b = el("div", "bubble assistant");
      if (testLive.text) b.innerHTML = md(testLive.text); else { b.textContent = testLive.reasoning ? "Thinking" : "Writing"; b.classList.add("dots"); }
      b.id = "tlivebubble"; row.appendChild(b); log.appendChild(row);
    }
    log.scrollTop = near ? log.scrollHeight : log.scrollTop;
    const s = $("tsend");
    s.textContent = testBusy ? "Stop" : "Send"; s.className = testBusy ? "stop" : "primary";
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
    const text = document.createElement("textarea"); text.rows = 4; text.placeholder = "Style instructions added to the card-writing prompt"; text.value = p.text || ""; text.dataset.pt = "1";
    box.append(name, text, mkBtn("Delete preset", () => box.remove(), "ghost"));
    return box;
  }
  function renderSettings() {
    const box = $("setfields");
    box.textContent = "";
    if (!cfg) { box.appendChild(el("div", "note", "Loading...")); return; }
    const s = cfg.settings;
    box.appendChild(el("h2", "", "Generation"));
    const sel = document.createElement("select"); sel.id = "s_conn";
    sel.appendChild(Object.assign(el("option", "", "Active / default connection"), { value: "" }));
    for (const c of cfg.connections) sel.appendChild(Object.assign(el("option", "", `${c.name}${c.model ? " (" + c.model + ")" : ""}${c.is_default ? " [default]" : ""}`), { value: c.id }));
    sel.value = s.connectionId || "";
    box.appendChild(field("Connection profile (writes the cards)", sel));
    const chk = sel.cloneNode(true); chk.id = "s_check";
    chk.options[0].textContent = "Same as above";
    chk.value = s.checkConnectionId || "";
    box.appendChild(field("Quality check model (a different one catches more)", chk));
    const img = el("select"); img.id = "s_img";
    for (const c of [{ id: "", name: "Default image connection" }, ...(cfg.imageConnections || [])]) { const o = el("option", "", c.name); o.value = c.id; img.appendChild(o); }
    img.value = s.imageConnectionId || "";
    box.appendChild(field("Portrait image connection", img));
    const rs = document.createElement("select"); rs.id = "s_reason";
    for (const [v, l] of REASON) rs.appendChild(Object.assign(el("option", "", l), { value: v }));
    rs.value = s.reasoningMode === "inherit" ? "inherit" : s.reasoningMode === "off" ? "off" : s.reasoningEffort;
    box.appendChild(field("Thinking / reasoning", rs));
    const num = (id, val, ph, step) => { const i = document.createElement("input"); Object.assign(i, { id, type: "number", step, placeholder: ph, value: val ?? "" }); return i; };
    box.appendChild(field("Temperature (blank = preset default)", num("s_temp", s.temperature, "e.g. 0.9", "0.05")));
    box.appendChild(field("Max response tokens (blank = 8000)", num("s_max", s.maxTokens, "e.g. 8000", "1")));
    box.appendChild(el("h2", "", "Lumiverse preset"));
    box.appendChild(el("div", "note", "Apply the writing style and rules from one of your Lumiverse presets to the interview, card writing and test chat. Pick which blocks to use."));
    const pre = document.createElement("select"); pre.id = "s_preset";
    pre.appendChild(Object.assign(el("option", "", "Don't use a preset"), { value: "" }));
    pre.appendChild(Object.assign(el("option", "", "My default preset (auto)"), { value: "auto" }));
    for (const p of cfg.presetOptions || []) pre.appendChild(Object.assign(el("option", "", p.name + (p.isDefault ? " [default]" : "")), { value: p.id }));
    pre.value = s.presetId || "";
    if (pre.value !== (s.presetId || "")) pre.value = "";
    pre.onchange = loadPresetBlocks;
    box.appendChild(field("Preset", pre));
    if (cfg.presetPermission === false) box.appendChild(el("div", "note", "Card Forge needs the Presets permission. Grant it in Lumiverse's Extensions panel."));
    const pinfo = el("div", "note"); pinfo.id = "s_pinfo";
    const pbl = el("div", "list"); pbl.id = "s_blocks";
    box.append(pinfo, pbl);
    presetBlocks = null;
    if (s.presetId) loadPresetBlocks();
    box.appendChild(el("h2", "", "Prompts"));
    const ta = (id, val, rows) => { const t = document.createElement("textarea"); Object.assign(t, { id, rows, value: val || "" }); return t; };
    box.appendChild(field("Interviewer prompt (how the chat assistant behaves)", ta("s_int", s.interviewPrompt, 9)));
    box.appendChild(field("Card-writing prompt (used on Finalize)", ta("s_fin", s.finalizePrompt, 9)));
    box.appendChild(field("Extra card requirements, always applied (language, length, POV...)", ta("s_style", s.styleNotes, 3)));
    box.appendChild(el("h2", "", "Style presets"));
    box.appendChild(el("div", "note", "Named style notes you can pick next to the Finalize button."));
    const pbox = el("div", "list"); pbox.id = "s_presets";
    for (const p of s.presets || []) pbox.appendChild(presetBlock(p));
    box.appendChild(pbox);
    box.appendChild(mkBtn("Add preset", () => pbox.appendChild(presetBlock({ id: "", name: "", text: "" }))));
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
    $("s_pinfo").textContent = msg.note || (msg.blocks.length ? `Blocks in "${msg.name}". Tick the ones to use (tick only style and content rules, not chat mechanics).` : "");
    const sel = new Set(msg.selected);
    for (const b of msg.blocks) {
      const row = el("label", "chk");
      const cb = document.createElement("input"); cb.type = "checkbox"; cb.dataset.bid = b.id; cb.checked = sel.has(b.id);
      cb.addEventListener("change", schedulePresetPreview);
      const ct = el("div", "ct");
      ct.appendChild(el("b", "", b.name));
      ct.appendChild(el("small", "", `${b.role}${b.enabled ? "" : ", currently off"} · ${b.chars} chars${b.preview ? " · " + b.preview : ""}`));
      row.append(cb, ct);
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
    return { connectionId: $("s_conn").value || null, checkConnectionId: $("s_check").value || null, imageConnectionId: $("s_img").value || null, temperature: n("s_temp"), maxTokens: n("s_max"),
      reasoningMode: r === "inherit" ? "inherit" : r === "off" ? "off" : "custom", reasoningEffort: r === "inherit" || r === "off" ? "medium" : r,
      interviewPrompt: $("s_int").value, finalizePrompt: $("s_fin").value, styleNotes: $("s_style").value,
      presets: presetsOut, activePreset,
      presetId: $("s_preset").value,
      presetBlockIds: presetBlocks && presetBlocks.presetId === $("s_preset").value ? checkedBlockIds() : (cfg.settings.presetId === $("s_preset").value ? cfg.settings.presetBlockIds : null) };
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
      it.appendChild(mkBtn("x", () => { pending = pending.filter((x) => x.id !== p.id); if (p.status !== "failed") send({ type: "detach", id: p.id }); renderTray(); }));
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
  $("filein").onchange = () => { const f = [...$("filein").files]; $("filein").value = ""; if (f.length) addFiles(f); };
  $("input").addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing && !coarse) { e.preventDefault(); sendInput(); } });
  $("input").addEventListener("input", () => grow($("input"), 150));
  $("tsend").onclick = testSend;
  $("tin").addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing && !coarse) { e.preventDefault(); testSend(); } });
  $("tin").addEventListener("input", () => grow($("tin"), 120));
  $("trestart").onclick = () => { if (!testBusy) testStart(); };
  let testSig = "";
  const openCard = () => { flushCard(); renderCard(); show("card"); };
  $("nav_chat").onclick = () => show("chat");
  $("nav_card").onclick = openCard;
  $("nav_test").onclick = () => {
    openCard();
    if (!card) return;
    const sig = currentDraft + JSON.stringify(readCard());
    if (sig !== testSig) { testSig = sig; testStart(); } else show("test");
  };
  $("nav_lib").onclick = () => show("lib");
  $("stress").onclick = () => { if (testBusy) return; stressRows = []; testBusy = true; renderTest(); send({ type: "stress", card: testCard }); };
  $("preset").onchange = () => { activePreset = $("preset").value; };
  $("finalize").onclick = () => {
    errorText = errorRaw = "";
    if (!messages[messages.length - 1]?.brief) send({ type: "plan", presetId: $("preset").value });
    else if (!card && !editing && !voicesShown()) send({ type: "voices" });
    else write("");
  };
  $("new").onclick = () => { errorText = ""; show("chat"); send({ type: "new_draft" }); toast("Started a new draft. Your other drafts are under Drafts."); };
  $("drafts").onclick = () => { renderDrafts(); show("drafts"); send({ type: "list_drafts" }); };
  $("draftsback").onclick = () => show("lib");
  $("draftnew").onclick = () => { errorText = ""; show("chat"); send({ type: "new_draft" }); };
  $("review").onclick = () => {
    chats = null; chatsError = ""; chosenChat = null; renderReview(); show("review");
    const id = editing?.id || savedId;
    if (id) send({ type: "list_chats", characterId: id });
  };
  $("npcs").onclick = openNpcs;
  $("refs").onclick = openRefs;
  $("refsback").onclick = () => show("lib");
  $("refschat").onclick = () => show("chat");
  $("reffile").onchange = () => { const f = $("reffile").files[0]; if (f) importRefFile(f); };
  $("pick").onclick = () => { pickMode = "edit"; $("picktitle").textContent = "Revise an existing character"; $("pickrolebox").hidden = true; $("pickgo").hidden = true; characters = null; $("q").value = ""; renderPicker(); show("pick"); send({ type: "list_characters" }); };
  $("q").addEventListener("input", renderPicker);
  $("pickback").onclick = () => show(pickMode === "ref" ? "refs" : "lib");
  $("pickgo").onclick = () => {
    if (!refPick.size) return;
    const role = $("pickrole")?.value || "blend";
    send({ type: "add_ref", items: [...refPick].map((id) => ({ source: { kind: "library", id }, role })) });
    refPick.clear(); pickMode = "edit"; $("pickrolebox").hidden = true; openRefs();
  };
  $("imp").onclick = () => show("import");
  $("impback").onclick = () => show("lib");
  $("file").onchange = () => { const f = $("file").files[0]; if (f) importFile(f); };
  $("impgo").onclick = () => { if (busy && busyKind === "import") { send({ type: "stop" }); return; } const t = $("paste").value.trim(); if (!t) { toast("Paste some text first.", true); return; } send({ type: "import_text", text: t }); toast("Converting text into a card..."); };
  $("hist").onclick = () => { const id = editing?.id || savedId; if (!id) return; backups = null; renderHistory(); show("hist"); send({ type: "list_backups", charId: id }); };
  $("histback").onclick = () => show("lib");
  $("gear").onclick = () => { renderSettings(); show("set"); send({ type: "get_settings" }); };
  $("setback").onclick = () => show("chat");
  $("setreset").onclick = () => { if (cfg) { $("s_int").value = cfg.defaults.interviewPrompt; $("s_fin").value = cfg.defaults.finalizePrompt; toast("Prompts reset. Press Save to keep that."); } };
  $("setsave").onclick = () => { if (cfg) send({ type: "save_settings", settings: readSettings() }); };
  $("dl").onclick = () => downloadV2(readCard());
  $("save").onclick = () => send({ type: "save_card", card: readCard() });

  const off = ctx.onBackendMessage((msg) => {
    switch (msg?.type) {
      case "state":
        messages = msg.messages || []; card = msg.card || null; editing = msg.editing || null;
        savedId = msg.savedId || null; drafts = msg.drafts || drafts; refs = msg.refs || []; refCap = msg.refCap || refCap; refInterviewCap = msg.refInterviewCap || refInterviewCap;
        currentDraft = msg.currentDraft || currentDraft;
        if (currentDraft !== portraitFor) { portraitFor = currentDraft; portrait = null; painting = false; send({ type: "get_portrait" }); }
        presets = msg.presets || []; activePreset = msg.activePreset || "";
        if (typeof msg.busy === "boolean") { busy = msg.busy; busyKind = msg.busyKind || ""; }
        renderChat(); if (screen === "drafts") renderDrafts(); if (screen === "refs") renderRefs(); break;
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
      case "settings": cfg = msg; if (screen === "set") renderSettings(); break;
      case "settings_saved": toast("Settings saved."); show("chat"); break;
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
        portrait = msg.url; painting = false; renderPortrait();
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
          if (s) s.textContent = n ? `${msg.approximate ? "~" : ""}${n} tok` : "";
        }
        const t = root.getElementById("total");
        if (t) t.textContent = `${msg.approximate ? "About " : ""}${total} tokens across all fields`;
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
