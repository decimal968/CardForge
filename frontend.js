// Card Forge frontend (v0.10). Plain ESM, no build step.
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
  --bg:var(--lumiverse-bg,#13161b);--elev:var(--lumiverse-bg-elevated,#1a1f26);--text:var(--lumiverse-text,#e8ecef);
  --muted:var(--lumiverse-text-muted,#a9b3bb);--dim:var(--lumiverse-text-dim,#7f8a93);--border:var(--lumiverse-border,rgba(255,255,255,.12));
  --pri:var(--lumiverse-primary,#7d8cf8);--pri-t:var(--lumiverse-primary-020,rgba(125,140,248,.2));--pri-c:var(--lumiverse-primary-contrast,#fff);
  --fill:var(--lumiverse-fill-subtle,rgba(255,255,255,.05));--danger:var(--lumiverse-danger,#e5636d);--r:var(--lumiverse-radius,12px);
  font-family:var(--lumiverse-font-family,system-ui,sans-serif);font-size:14px;line-height:1.5;color:var(--text)}
*{box-sizing:border-box}
[hidden]{display:none!important}
.app{display:flex;flex-direction:column;height:100%;min-height:440px;position:relative;--line:var(--border);--r2:calc(var(--r) - 2px)}
header{display:flex;flex-direction:column;gap:8px;padding:10px 12px;border-bottom:1px solid var(--line)}
.top{display:flex;align-items:center;gap:8px}
.mark{width:32px;height:32px;flex:none;display:grid;place-items:center;border-radius:9px;background:var(--pri-t);color:var(--pri)}.mark svg{width:20px;height:20px}
.title{flex:1;min-width:0;display:flex;flex-direction:column}.title b{font-size:15px;line-height:1.25}
.chip{font-size:11.5px;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nav{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
#menu::after{content:" \\25BE"}#menu.open::after{content:" \\25B4"}.nav button{min-width:0;padding:5px 4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
main{display:flex;flex-direction:column;flex:1;min-height:0}
button{font:inherit;color:inherit;cursor:pointer;border:1px solid var(--line);background:var(--fill);border-radius:var(--r2);padding:7px 12px;min-height:36px}
button:hover:not(:disabled){border-color:var(--pri)}
button:focus-visible{outline:2px solid var(--pri);outline-offset:2px}
button:disabled{opacity:.4;cursor:default}
button.ghost{background:transparent;font-size:13px}
button.primary{background:var(--pri);border-color:var(--pri);color:var(--pri-c);font-weight:600}
button.stop,button.danger{background:var(--danger);border-color:var(--danger);color:#fff;font-weight:600}
button.mini{font-size:12px;min-height:28px;padding:0 8px;background:transparent;border-color:transparent;color:var(--muted)}
textarea,input,select{width:100%;font:inherit;color:var(--text);background:var(--fill);border:1px solid var(--line);border-radius:var(--r2);padding:8px 10px;outline:none}
textarea{resize:vertical}
textarea:focus,input:focus,select:focus{border-color:var(--pri)}
select option{background:var(--elev);color:var(--text)}
.log{flex:1;overflow-y:auto;padding:16px 14px;display:flex;flex-direction:column;gap:18px}
.hint{margin:auto 0;color:var(--muted)}
.hint b{display:block;color:var(--text);margin-bottom:4px;font-size:20px;line-height:1.3}
.starters{display:flex;flex-direction:column;gap:6px;margin-top:14px}.starters button{text-align:left;padding:10px 12px;color:var(--text)}
.row{display:flex;flex-direction:column;gap:6px}
.row.user{align-self:flex-end;align-items:flex-end;max-width:85%}.row.assistant{align-items:stretch}
.bubble{white-space:pre-wrap;overflow-wrap:anywhere}
.bubble.user{background:var(--pri-t);padding:9px 14px;border-radius:18px 18px 4px 18px}
.bubble.assistant{line-height:1.6}
.bubble.plan{border:1px solid var(--pri);border-radius:var(--r);padding:12px 14px;background:var(--fill)}
.bubble.plan::before{content:"Card plan";display:block;font-weight:700;color:var(--pri);margin-bottom:6px}
.bubble code{font-family:var(--lumiverse-font-mono,monospace);font-size:12.5px;background:var(--fill);padding:1px 5px;border-radius:5px}
.bubble em{color:var(--lumiverse-prose-italic,var(--muted))}
.dots::after{content:"...";animation:b 1s steps(4) infinite}
@keyframes b{0%{content:""}25%{content:"."}50%{content:".."}75%{content:"..."}}
details.think{font-size:12.5px;color:var(--muted)}
details.think summary{cursor:pointer;user-select:none;color:var(--dim)}
details.think .tt{margin-top:4px;padding:7px 10px;border-left:2px solid var(--line);white-space:pre-wrap;max-height:240px;overflow:auto}
.chips{display:flex;flex-direction:column;gap:6px;margin-top:4px}
.chips button{display:flex;gap:10px;align-items:center;text-align:left;font-size:13.5px;padding:8px 12px}
.chips button:not(.go)::before{content:"";width:18px;height:18px;flex:none;border:1.5px solid var(--dim);border-radius:5px;display:grid;place-items:center;font-size:12px;line-height:1}
.chips button.on{border-color:var(--pri);background:var(--pri-t)}
.chips button.on::before{content:"\\2713";background:var(--pri);border-color:var(--pri);color:var(--pri-c)}
.chips button.go{justify-content:center;background:var(--pri);border-color:var(--pri);color:var(--pri-c);font-weight:600}
.acts{display:flex;gap:2px;align-items:center;flex-wrap:wrap}
.row.user .acts{justify-content:flex-end}
.acts button{font-size:12px;min-height:28px;padding:0 8px;background:transparent;color:var(--dim);border-color:transparent}
.acts .sw{font-size:12px;color:var(--dim);min-width:30px;text-align:center}
.err{margin:0 12px 8px;padding:9px 12px;border-radius:var(--r2);background:color-mix(in srgb,var(--danger) 18%,transparent);border:1px solid var(--danger);font-size:13px;user-select:text;white-space:pre-wrap;word-break:break-word}
.dock{padding:8px 12px 12px;border-top:1px solid var(--line);display:flex;flex-direction:column;gap:8px}
.progress{display:flex;flex-direction:column;gap:6px;font-size:12px;color:var(--dim)}
.bar{display:flex;gap:3px}.bar i{flex:1;height:4px;border-radius:2px;background:var(--line)}.bar i.done{background:var(--pri)}
.todo{display:flex;gap:6px;align-items:center;overflow-x:auto;white-space:nowrap}
.todo button{flex:none;min-height:26px;font-size:12px;padding:0 10px;border-radius:999px;background:transparent;color:var(--muted)}
.cta{display:flex;gap:8px}.cta button{flex:1}.cta select{flex:0 0 40%;font-size:13px}
.composer{display:flex;gap:4px;align-items:flex-end;padding:4px;border:1px solid var(--line);border-radius:24px;background:var(--fill)}
.composer:focus-within{border-color:var(--pri)}
.composer textarea{resize:none;min-height:38px;max-height:150px;border:0;background:transparent}
.composer button{min-height:38px;min-width:64px;border-radius:999px}
.composer button.attach{min-width:38px;width:38px;flex:none;padding:0;font-size:22px;line-height:1;border-color:transparent;background:transparent}
.tray{display:flex;gap:8px;flex-wrap:wrap}
.tray .it{position:relative;display:flex;align-items:center;gap:6px;padding:4px 30px 4px 4px;border:1px solid var(--line);border-radius:var(--r2);background:var(--fill);max-width:100%}
.tray .it img{width:44px;height:44px;object-fit:cover;border-radius:6px;display:block}
.tray .it .nm{font-size:12px;max-width:140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding-left:4px}
.tray .it .st{font-size:11px;color:var(--dim)}
.tray .it button{position:absolute;top:2px;right:2px;width:24px;height:24px;min-height:0;padding:0;font-size:12px;border-radius:50%;background:var(--bg)}
.atts{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}.row.assistant .atts{justify-content:flex-start}
.atts img.thumb{max-width:150px;max-height:150px;border-radius:10px;border:1px solid var(--line);object-fit:cover;display:block}
.atts .fchip{padding:4px 10px;border:1px solid var(--line);border-radius:999px;background:var(--fill);font-size:12px;max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pane{flex:1;overflow-y:auto;padding:14px 12px;display:flex;flex-direction:column;gap:12px}
.foot{display:flex;gap:8px;padding:10px 12px;border-top:1px solid var(--line)}.foot button{flex:1}.foot button.primary{flex:1.6}
.hero{display:flex;gap:12px;align-items:center}.hero .av{width:48px;height:48px;flex:none;display:grid;place-items:center;border-radius:14px;background:var(--pri);color:var(--pri-c);font-size:22px;font-weight:700}
.hero b{display:block;font-size:18px;line-height:1.3;overflow-wrap:anywhere}
.tabs{display:flex;overflow-x:auto;flex:none;padding:0 6px;border-bottom:1px solid var(--line)}
.tabs button{flex:1 0 auto;font-size:13px;padding:8px 10px;border:0;border-bottom:2px solid transparent;border-radius:0;background:transparent;color:var(--muted)}
.tabs button.on{border-bottom-color:var(--pri);color:var(--text);font-weight:600}
.sec{display:flex;flex-direction:column;gap:16px}
.fw{display:flex;flex-direction:column;gap:5px}
.fh{display:flex;align-items:center;gap:4px;font-size:13px}
.fh .fl{flex:1;min-width:0;font-weight:600}.fh .tk{color:var(--dim);font-size:11.5px;white-space:nowrap}
.rw{display:flex;gap:6px;align-items:center}.rw input{flex:1}
label.f{display:flex;flex-direction:column;gap:4px;color:var(--muted);font-size:12.5px}
h2{margin:10px 0 0;font-size:15px}h2:first-child{margin-top:0}
.list{display:flex;flex-direction:column;gap:6px}
.item{display:flex;gap:6px;align-items:stretch}
.item .main{flex:1;text-align:left;padding:10px 12px;display:flex;flex-direction:column;gap:2px;min-width:0}
.item .main small{color:var(--dim)}
.item .main.cur{border-color:var(--pri);background:var(--pri-t)}
.item .main span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.note,.total{color:var(--dim);font-size:12.5px}
input[type=checkbox]{width:auto;margin-top:3px;flex:none}
.chk{display:flex;gap:8px;align-items:flex-start;padding:8px 10px;border:1px solid var(--line);border-radius:var(--r2);background:var(--fill);cursor:pointer}
.chk .ct{display:flex;flex-direction:column;gap:2px;min-width:0}.chk .ct small{color:var(--dim);overflow-wrap:anywhere}
.preset{border:1px solid var(--line);border-radius:var(--r);padding:10px;display:flex;flex-direction:column;gap:8px}
.voices{display:flex;flex-direction:column;gap:6px}.voices button{text-align:left;padding:10px 12px;display:flex;flex-direction:column;gap:2px}.voices button span{color:var(--muted);font-size:13px}
.report{display:flex;flex-direction:column;gap:8px}.issue{border:1px solid var(--line);border-radius:var(--r2);padding:8px 10px;display:flex;gap:10px;align-items:center}.issue div{flex:1;min-width:0;font-size:13px}.issue b{display:block}
.toast{position:absolute;left:12px;right:12px;bottom:76px;padding:9px 12px;border-radius:var(--r2);background:var(--elev);border:1px solid var(--pri);box-shadow:0 6px 24px #0006;font-size:13px;z-index:5}
.toast.bad{border-color:var(--danger)}
@media (prefers-reduced-motion:reduce){.dots::after{animation:none;content:"..."}}
`;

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

const SCREENS = ["chat", "pick", "set", "card", "drafts", "import", "hist", "test"];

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
    <header>
      <div class="top"><span class="mark" aria-hidden="true">${ICON}</span><div class="title"><b>Card Forge</b><span class="chip" id="chip" hidden></span></div>
        <button class="ghost" id="menu" aria-expanded="false">Menu</button><button class="ghost" id="close" ${docked ? "hidden" : ""}>Close</button></div>
      <div class="nav" id="nav" hidden><button class="ghost" id="drafts">Drafts</button><button class="ghost" id="pick">Characters</button><button class="ghost" id="imp">Import</button>
        <button class="ghost" id="hist" hidden>History</button><button class="ghost" id="gear">Settings</button><button class="ghost" id="new">New</button></div>
    </header>
    <main id="chat">
      <div class="log" id="log"></div>
      <div class="err" id="err" hidden></div>
      <div class="dock">
        <div class="progress" id="progress" hidden></div>
        <div class="cta"><select id="preset" hidden></select><button class="primary" id="finalize">Plan card</button><button id="opencard" hidden>Open card</button></div>
        <div class="tray" id="tray" hidden></div>
        <div class="composer"><button class="attach" id="attach" title="Attach photos or files" aria-label="Attach photos or files">+</button><textarea id="input" rows="1" placeholder="Describe your idea..."></textarea><button class="primary" id="send">Send</button></div>
        <input type="file" id="filein" multiple hidden>
      </div>
    </main>
    <main id="pickview" hidden><div class="pane"><h2>Revise an existing character</h2><input id="q" placeholder="Search characters..."><div class="list" id="plist"></div></div>
      <div class="foot"><button id="pickback">Back</button></div></main>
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
      <div class="foot"><button id="back">Chat</button><button id="testbtn">Test</button><button id="dl">Download</button><button class="primary" id="save">Save</button></div></main>
    <main id="testview" hidden><div class="log" id="tlog"></div>
      <div class="dock"><div class="composer"><textarea id="tin" rows="1" placeholder="Say something to the character..."></textarea><button class="primary" id="tsend">Send</button></div></div>
      <div class="foot"><button id="tback">Back to card</button><button id="trestart">Restart</button><button id="stress">Stress test</button></div></main>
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
  let pickedFor = "", voices = null, stage = "", report = null, checking = false, stressRows = null, savedId = null, cardDirty = false, cardDraft = "", syncTimer = 0, activeTab = "Basics";

  const mkBtn = (label, fn, cls) => { const b = el("button", cls || "", label); b.onclick = fn; return b; };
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
    if (!messages.length && !typing) {
      const h = el("div", "hint");
      h.appendChild(el("b", "", editing ? (editing.imported ? `Imported "${editing.name}"` : `Revising "${editing.name}"`) : "Describe your character"));
      h.appendChild(document.createTextNode(editing
        ? "Tell me what to change, or ask for ideas to improve it. When you're done, generate the updated card."
        : "Even one sentence is enough. I'll ask questions until it's ready, then you can plan the card."));
      const starters = el("div", "starters");
      for (const t of editing ? ["Suggest what to improve", "Make the first message stronger", "Give the personality more depth"]
        : ["A rival who secretly respects me", "A grumpy innkeeper with a hidden past", "Surprise me with three concepts"])
        starters.appendChild(mkBtn(t, () => prefill(t)));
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
      const bar = el("div", "bar");
      for (const p of PARTS) bar.appendChild(el("i", open.includes(p) ? "" : "done"));
      const todo = el("div", "todo");
      todo.appendChild(el("span", "", open.length ? `${PARTS.length - open.length} of ${PARTS.length} decided. Still open:` : "Everything is decided. Ready to plan."));
      for (const p of open) todo.appendChild(mkBtn(p, () => prefill(`Let's work on the ${p.toLowerCase()}.`)));
      pr.append(bar, todo);
    }
    $("finalize").disabled = busy || messages.length === 0;
    $("opencard").hidden = !card || busy;
    $("chip").hidden = !editing;
    $("chip").textContent = editing ? `${editing.imported ? "Imported" : "Editing"}: ${editing.name}` : "";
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
    const hero = el("div", "hero"), info = el("div");
    const av = el("span", "av"), nm = el("b");
    const setName = (v) => { nm.textContent = v || "Unnamed character"; av.textContent = (v || "?").trim().charAt(0).toUpperCase() || "?"; };
    setName(card?.name);
    const tot = el("div", "total", "Counting tokens...");
    tot.id = "total";
    info.append(nm, tot); hero.append(av, info);
    box.appendChild(hero);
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
    if (!report || report.draft !== cardDraft) return;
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
    for (const c of shown.slice(0, 200)) {
      const b = mkBtn(c.name, () => { send({ type: "edit_character", id: c.id }); show("chat"); });
      b.style.textAlign = "left"; b.style.padding = "10px 12px";
      list.appendChild(b);
    }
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
    box.appendChild(field("Connection profile", sel));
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
    return { connectionId: $("s_conn").value || null, temperature: n("s_temp"), maxTokens: n("s_max"),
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
  function setMenu(open) { $("nav").hidden = !open; $("menu").classList.toggle("open", open); $("menu").setAttribute("aria-expanded", String(open)); }
  $("menu").onclick = () => setMenu($("nav").hidden);
  $("nav").addEventListener("click", (e) => { if (e.target.closest("button")) setMenu(false); });
  const coarse = matchMedia("(pointer: coarse)").matches;
  $("send").onclick = sendInput;
  $("attach").onclick = () => $("filein").click();
  $("filein").onchange = () => { const f = [...$("filein").files]; $("filein").value = ""; if (f.length) addFiles(f); };
  $("input").addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing && !coarse) { e.preventDefault(); sendInput(); } });
  $("input").addEventListener("input", () => grow($("input"), 150));
  $("tsend").onclick = testSend;
  $("tin").addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing && !coarse) { e.preventDefault(); testSend(); } });
  $("tin").addEventListener("input", () => grow($("tin"), 120));
  $("tback").onclick = () => show("card");
  $("trestart").onclick = () => { if (!testBusy) testStart(); };
  $("testbtn").onclick = testStart;
  $("stress").onclick = () => { if (testBusy) return; stressRows = []; testBusy = true; renderTest(); send({ type: "stress", card: testCard }); };
  $("preset").onchange = () => { activePreset = $("preset").value; };
  $("finalize").onclick = () => {
    errorText = errorRaw = "";
    if (!messages[messages.length - 1]?.brief) send({ type: "plan", presetId: $("preset").value });
    else if (!card && !editing && !voicesShown()) send({ type: "voices" });
    else write("");
  };
  $("opencard").onclick = () => { renderCard(); show("card"); };
  $("new").onclick = () => { errorText = ""; show("chat"); send({ type: "new_draft" }); toast("Started a new draft. Your other drafts are under Drafts."); };
  $("drafts").onclick = () => { renderDrafts(); show("drafts"); send({ type: "list_drafts" }); };
  $("draftsback").onclick = () => show("chat");
  $("draftnew").onclick = () => { errorText = ""; show("chat"); send({ type: "new_draft" }); };
  $("pick").onclick = () => { characters = null; $("q").value = ""; renderPicker(); show("pick"); send({ type: "list_characters" }); };
  $("q").addEventListener("input", renderPicker);
  $("pickback").onclick = () => show("chat");
  $("imp").onclick = () => show("import");
  $("impback").onclick = () => show("chat");
  $("file").onchange = () => { const f = $("file").files[0]; if (f) importFile(f); };
  $("impgo").onclick = () => { if (busy && busyKind === "import") { send({ type: "stop" }); return; } const t = $("paste").value.trim(); if (!t) { toast("Paste some text first.", true); return; } send({ type: "import_text", text: t }); toast("Converting text into a card..."); };
  $("hist").onclick = () => { const id = editing?.id || savedId; if (!id) return; backups = null; renderHistory(); show("hist"); send({ type: "list_backups", charId: id }); };
  $("histback").onclick = () => show("chat");
  $("gear").onclick = () => { renderSettings(); show("set"); send({ type: "get_settings" }); };
  $("setback").onclick = () => show("chat");
  $("setreset").onclick = () => { if (cfg) { $("s_int").value = cfg.defaults.interviewPrompt; $("s_fin").value = cfg.defaults.finalizePrompt; toast("Prompts reset. Press Save to keep that."); } };
  $("setsave").onclick = () => { if (cfg) send({ type: "save_settings", settings: readSettings() }); };
  $("back").onclick = () => show("chat");
  $("dl").onclick = () => downloadV2(readCard());
  $("save").onclick = () => send({ type: "save_card", card: readCard() });

  const off = ctx.onBackendMessage((msg) => {
    switch (msg?.type) {
      case "state":
        messages = msg.messages || []; card = msg.card || null; editing = msg.editing || null;
        savedId = msg.savedId || null; drafts = msg.drafts || drafts; currentDraft = msg.currentDraft || currentDraft; presets = msg.presets || []; activePreset = msg.activePreset || "";
        if (typeof msg.busy === "boolean") { busy = msg.busy; busyKind = msg.busyKind || ""; }
        renderChat(); if (screen === "drafts") renderDrafts(); break;
      case "busy": busy = !!msg.value; busyKind = msg.kind || ""; if (busy) { if (busyKind === "reply") voices = null; stage = ""; errorText = errorRaw = ""; delete thinkOpen.live; live = { text: "", reasoning: "" }; } renderChat(); break;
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
      case "report": checking = false; report = { draft: msg.draft, issues: msg.issues || [], error: msg.error, full: true }; renderReport(); break;
      case "stress_result": stressRows?.push(msg); renderTest(); break;
      case "stress_done": testBusy = false; renderTest(); if (msg.error) toast(msg.error, true); break;
      case "card": card = msg.card; checking = false; report = { draft: currentDraft, issues: msg.issues || [] }; renderCard(); show("card"); renderChat(); break;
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
        w.appendChild(b); edTab.root.appendChild(w);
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
