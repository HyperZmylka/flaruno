/* FLARUNO — strona internetowa (docs/). Logika: render treści, filtry, wyszukiwarka, kopiowanie. */
(function () {
  "use strict";

  const DATA = window.FLARUNO || { releases: [], news: [], categories: ["Wszystkie"], stats: {}, latest: null, repo: {} };
  const API = Array.isArray(window.FLARUNO_API) ? window.FLARUNO_API : [];

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ESC_MAP[ch]);

  const PL_MAP = { ą: "a", ć: "c", ę: "e", ł: "l", ń: "n", ó: "o", ś: "s", ź: "z", ż: "z" };
  function normalize(text) {
    return String(text ?? "").toLowerCase().replace(/[ąćęłńóśźż]/g, (ch) => PL_MAP[ch] || ch).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function plural(n, one, few, many) {
    if (n === 1) return one;
    const d = n % 10, h = n % 100;
    if (d >= 2 && d <= 4 && !(h >= 12 && h <= 14)) return few;
    return many;
  }

  const fmtLong = new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Warsaw" });
  const fmtShort = new Intl.DateTimeFormat("pl-PL", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Europe/Warsaw" });
  function fmtDate(iso, short) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return (short ? fmtShort : fmtLong).format(d);
  }
  function fmtBytes(n) {
    const size = Number(n);
    if (!Number.isFinite(size)) return "";
    if (size < 1024) return `${size} B`;
    if (size < 1048576) return `${(size / 1024).toFixed(1).replace(".", ",")} KB`;
    return `${(size / 1048576).toFixed(2).replace(".", ",")} MB`;
  }
  const fmtInt = (n) => Number(n || 0).toLocaleString("pl-PL");
  const anchorForTag = (tag) => String(tag || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const postUrl = (post) => `artykul.html?wpis=${encodeURIComponent(post.id)}`;
  const newsForRelease = (tag) => (DATA.news || []).find((p) => p.kind === "release" && p.releaseTag === tag) || null;
  const postAccent = (post) => (["violet", "pink", "blue", "cyan", "gold", "green"].includes(post.accent) ? post.accent : "violet");

  function readingMinutes(md) {
    const text = String(md || "").replace(/```[\s\S]*?```/g, " ");
    const words = text.split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 190));
  }

  // Pokazuje treść wpisu bez pierwszego nagłówka, gdy powtarza on tytuł wpisu.
  function bodyForDisplay(post) {
    const md = String(post.body || "");
    const m = md.match(/^\s*(#{1,3})\s+([^\n]+)\n+/);
    if (!m) return md;
    const heading = normalize(m[2]).trim();
    const title = normalize(post.title || "").trim();
    const name = normalize(post.name || "").trim();
    const ver = post.version || "";
    const sameAsTitle = heading === title || (name && heading === name);
    const versionHeading = post.kind === "release" && ver && (
      heading.startsWith(`flaruno ${normalize(ver)}`) || heading.startsWith(`blockverse ${normalize(ver)}`) ||
      heading === normalize(`flaruno ${ver}`) || heading === normalize(`blockverse ${ver}`)
    );
    return sameAsTitle || versionHeading ? md.slice(m[0].length) : md;
  }

  // ---------- Podświetlanie kodu ----------

  const JS_KEYWORDS = new Set(["const", "let", "var", "function", "return", "if", "else", "for", "while", "new", "class", "extends", "async", "await", "true", "false", "null", "undefined", "typeof", "instanceof", "of", "in", "do", "switch", "case", "break", "continue", "try", "catch", "finally", "throw", "this", "import", "export", "from", "default", "delete", "void", "yield", "static"]);
  const LUA_KEYWORDS = new Set(["local", "function", "end", "if", "then", "else", "elseif", "for", "in", "do", "while", "repeat", "until", "return", "and", "or", "not", "nil", "true", "false", "break", "goto"]);
  const PS_KEYWORDS = new Set(["Get-FileHash", "Get-Content", "Set-Content", "Get-ChildItem", "ForEach-Object", "Write-Host", "param", "if", "else", "foreach", "function", "return"]);

  function highlightCode(code, lang) {
    const l = String(lang || "").toLowerCase();
    const kind = l === "js" || l === "javascript" ? "js" : l === "lua" ? "lua" : l === "json" ? "json" : l === "powershell" || l === "ps1" || l === "ps" ? "ps" : "";
    if (!kind) return esc(code);
    const isJs = kind === "js", isLua = kind === "lua", isPs = kind === "ps";
    const keywords = isJs ? JS_KEYWORDS : isLua ? LUA_KEYWORDS : isPs ? PS_KEYWORDS : new Set(["true", "false", "null"]);
    const text = String(code);
    const n = text.length;
    let out = "", i = 0;
    const isWordStart = (ch) => /[A-Za-z_$]/.test(ch);
    const isWord = (ch) => /[A-Za-z0-9_$]/.test(ch);
    while (i < n) {
      const ch = text[i];
      if (/\s/.test(ch)) { out += ch; i++; continue; }
      if (isJs && ch === "/" && text[i + 1] === "/") {
        let j = text.indexOf("\n", i); if (j < 0) j = n;
        out += `<span class="tok-c">${esc(text.slice(i, j))}</span>`; i = j; continue;
      }
      if (isJs && ch === "/" && text[i + 1] === "*") {
        let j = text.indexOf("*/", i + 2); j = j < 0 ? n : j + 2;
        out += `<span class="tok-c">${esc(text.slice(i, j))}</span>`; i = j; continue;
      }
      if (isLua && ch === "-" && text[i + 1] === "-") {
        let j;
        if (text.startsWith("--[[", i)) { const e = text.indexOf("]]", i + 4); j = e < 0 ? n : e + 2; }
        else { const e = text.indexOf("\n", i); j = e < 0 ? n : e; }
        out += `<span class="tok-c">${esc(text.slice(i, j))}</span>`; i = j; continue;
      }
      if (isPs && ch === "#") {
        let j = text.indexOf("\n", i); if (j < 0) j = n;
        out += `<span class="tok-c">${esc(text.slice(i, j))}</span>`; i = j; continue;
      }
      if (ch === '"' || ch === "'" || (isJs && ch === "`")) {
        let j = i + 1;
        while (j < n && text[j] !== ch) {
          if (text[j] === "\\") j++;
          else if (text[j] === "\n" && ch !== "`") break;
          j++;
        }
        if (j < n && text[j] === ch) j++;
        out += `<span class="tok-s">${esc(text.slice(i, j))}</span>`; i = j; continue;
      }
      if (/[0-9]/.test(ch) && !(i > 0 && isWord(text[i - 1]))) {
        let j = i + 1;
        while (j < n && /[0-9a-fA-FxX._]/.test(text[j])) j++;
        out += `<span class="tok-n">${esc(text.slice(i, j))}</span>`; i = j; continue;
      }
      if (isWordStart(ch)) {
        let j = i + 1;
        while (j < n && isWord(text[j])) j++;
        const word = text.slice(i, j);
        if (keywords.has(word)) out += `<span class="tok-k">${esc(word)}</span>`;
        else {
          let k = j; while (k < n && (text[k] === " " || text[k] === "\t")) k++;
          if (text[k] === "(") out += `<span class="tok-f">${esc(word)}</span>`;
          else if ((isJs || isPs) && /^[A-Z]/.test(word)) out += `<span class="tok-b">${esc(word)}</span>`;
          else out += esc(word);
        }
        i = j; continue;
      }
      out += esc(ch); i++;
    }
    return out;
  }

  // ---------- Markdown (bezpieczny renderer) ----------

  function safeUrl(raw) {
    const url = String(raw || "").trim();
    if (!url) return "";
    if (/^(javascript|data|vbscript):/i.test(url.replace(/[\s\u0000-\u001f]+/g, ""))) return "";
    return url;
  }

  function renderInline(text) {
    const tokens = [];
    let s = String(text ?? "").replace(/`([^`]+)`/g, (_, code) => {
      tokens.push(`<code>${esc(code)}</code>`);
      return `\u0000${tokens.length - 1}\u0000`;
    });
    s = esc(s);
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
      const raw = url.replace(/&amp;/g, "&");
      const href = safeUrl(raw);
      if (!href) return label;
      const external = /^https?:\/\//i.test(href);
      return `<a href="${esc(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${label}</a>`;
    });
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/__([^_]+)__/g, "<strong>$1</strong>");
    s = s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>");
    return s.replace(/\u0000(\d+)\u0000/g, (_, i) => tokens[Number(i)]);
  }

  function listMarker(line) {
    const m = line.match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/);
    return m ? { indent: m[1].length, marker: m[2], ordered: /\d/.test(m[2]), text: m[3] } : null;
  }

  function parseListBlock(lines) {
    if (!lines.length) return "";
    const first = listMarker(lines[0]);
    if (!first) return "";
    const base = first.indent;
    const ordered = first.ordered;
    let html = ordered ? "<ol>" : "<ul>";
    let i = 0;
    while (i < lines.length) {
      const m = listMarker(lines[i]);
      if (!m || m.indent !== base || m.ordered !== ordered) { i++; continue; }
      let text = m.text;
      i++;
      const nested = [];
      while (i < lines.length) {
        const l = lines[i];
        const lm = listMarker(l);
        const ind = (l.match(/^\s*/) || [""])[0].length;
        if (lm) {
          if (lm.indent > base) { nested.push(l); i++; continue; }
          break;
        }
        if (ind > base) { text += " " + l.trim(); i++; continue; }
        break;
      }
      let li = renderInline(text);
      if (nested.length) li += parseListBlock(nested);
      html += `<li>${li}</li>`;
    }
    return html + (ordered ? "</ol>" : "</ul>");
  }

  function codeBlockHtml(code, lang) {
    const label = String(lang || "text").toLowerCase();
    const titles = { js: "JavaScript", javascript: "JavaScript", lua: "Lua", powershell: "PowerShell", ps1: "PowerShell", text: "Tekst", txt: "Tekst", json: "JSON", bash: "Shell" };
    return `<div class="code-block"><div class="code-head"><span class="code-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="code-lang">${esc(label)}</span><span class="code-title">${esc(titles[label] || label)}</span><button class="code-copy" type="button" data-copy-code>Kopiuj</button></div><pre><code data-hl="1">${highlightCode(code, label)}</code></pre></div>`;
  }

  function renderMarkdown(md) {
    const lines = String(md || "").replace(/\r\n?/g, "\n").split("\n");
    const slugs = new Map();
    let html = "";
    let i = 0;
    const uniqueSlug = (text) => {
      const base = text.toLowerCase().replace(/[ąćęłńóśźż]/g, (c) => PL_MAP[c] || c).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "sekcja";
      const count = slugs.get(base) || 0;
      slugs.set(base, count + 1);
      return count ? `${base}-${count + 1}` : base;
    };
    while (i < lines.length) {
      const line = lines[i];
      const fence = line.match(/^\s*```\s*([\w+-]*)\s*$/);
      if (fence) {
        const buf = [];
        i++;
        while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) { buf.push(lines[i]); i++; }
        i++;
        html += codeBlockHtml(buf.join("\n"), fence[1] || "text");
        continue;
      }
      if (/^\s*$/.test(line)) { i++; continue; }
      const h = line.match(/^(#{1,4})\s+(.+?)\s*#*\s*$/);
      if (h) {
        const level = h[1].length === 1 ? 2 : Math.min(h[1].length, 4);
        const raw = h[2];
        const plain = raw.replace(/[`*_]/g, "");
        html += `<h${level} id="${esc(uniqueSlug(plain))}">${renderInline(raw)}</h${level}>`;
        i++; continue;
      }
      if (/^\s*([-*_])(?:\s*\1){2,}\s*$/.test(line)) { html += "<hr>"; i++; continue; }
      if (/^\s*>\s?/.test(line)) {
        const buf = [];
        while (i < lines.length && /^\s*>\s?/.test(lines[i])) { buf.push(lines[i].replace(/^\s*>\s?/, "")); i++; }
        html += `<blockquote>${renderMarkdown(buf.join("\n"))}</blockquote>`;
        continue;
      }
      if (/^\s*\|.*\|\s*$/.test(line) && i + 1 < lines.length && /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(lines[i + 1])) {
        const cells = (row) => row.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
        const head = cells(line);
        const rows = [];
        i += 2;
        while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) { rows.push(cells(lines[i])); i++; }
        html += `<div class="table-wrap md-table"><table class="data-table"><thead><tr>${head.map((c) => `<th>${renderInline(c)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${head.map((_, k) => `<td>${renderInline(r[k] || "")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
        continue;
      }
      const lm = listMarker(line);
      if (lm) {
        const base = lm.indent, ordered = lm.ordered;
        const buf = [];
        while (i < lines.length) {
          const l = lines[i];
          const mm = listMarker(l);
          const ind = (l.match(/^\s*/) || [""])[0].length;
          if (/^\s*$/.test(l)) break;
          if (mm) {
            if (ind < base) break;
            if (ind === base && mm.ordered !== ordered) break;
            buf.push(l); i++; continue;
          }
          if (ind > base) { buf.push(l); i++; continue; }
          break;
        }
        html += parseListBlock(buf);
        continue;
      }
      const para = [];
      while (i < lines.length && !/^\s*$/.test(lines[i]) && !/^\s*```/.test(lines[i]) && !/^#{1,4}\s/.test(lines[i]) && !/^\s*>\s?/.test(lines[i]) && !listMarker(lines[i]) && !/^\s*([-*_])(?:\s*\1){2,}\s*$/.test(lines[i])) {
        para.push(lines[i].trim()); i++;
      }
      if (para.length) html += `<p>${renderInline(para.join(" "))}</p>`;
      else i++;
    }
    return html;
  }

  // ---------- Kopiowanie ----------

  async function copyText(text) {
    const value = String(text ?? "");
    try {
      if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(value); return true; }
    } catch { /* próbujemy metody zapasowej */ }
    try {
      const ta = document.createElement("textarea");
      ta.value = value; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand("copy");
      ta.remove(); return ok;
    } catch { return false; }
  }

  const flashTimers = new WeakMap();
  function flashLabel(btn, text) {
    if (!btn.dataset.label) btn.dataset.label = btn.textContent;
    const prev = flashTimers.get(btn);
    if (prev) clearTimeout(prev);
    btn.textContent = text;
    btn.classList.add("copied");
    flashTimers.set(btn, setTimeout(() => {
      btn.textContent = btn.dataset.label || btn.textContent;
      btn.classList.remove("copied");
    }, 1800));
  }

  function wireCopyButtons() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-copy], [data-copy-code], [data-copy-target]");
      if (!btn) return;
      let text = "";
      if (btn.hasAttribute("data-copy")) text = btn.getAttribute("data-copy") || "";
      else if (btn.hasAttribute("data-copy-target")) { const t = $(btn.getAttribute("data-copy-target")); text = t ? t.textContent : ""; }
      else { const block = btn.closest(".code-block"); const code = block && block.querySelector("pre code"); text = code ? code.textContent : ""; }
      if (!text) return;
      copyText(text).then((ok) => flashLabel(btn, ok ? (btn.getAttribute("data-copied-label") || "Skopiowano ✓") : "Błąd kopiowania"));
    });
  }

  // ---------- Karty i wiersze plików ----------

  const icoSvg = (name) => `<svg class="ico" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  function assetIcon(name) {
    const kind = /mcp/i.test(name) && /\.exe$/i.test(name) ? "cpu" : /\.exe$/i.test(name) ? "save" : /\.txt$|sums/i.test(name) ? "file-text" : "package";
    return icoSvg(kind);
  }
  const GLYPH_CUBE = `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5 41 14.5v19L24 43 7 33.5v-19z"/><path d="M7 14.5 24 24l17-9.5"/><path d="M24 24v19"/><path d="M24 15 31 19v8l-7 4-7-4v-8z"/></svg>`;
  const GLYPH_LAYERS = `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 7 42 17 24 27 6 17z"/><path d="M6 23l18 10 18-10"/><path d="M6 29l18 10 18-10"/></svg>`;
  function postGlyph(isRelease) { return isRelease ? GLYPH_CUBE : GLYPH_LAYERS; }

  function assetRowHtml(a) {
    const hashShort = a.sha256 ? ` · SHA-256 <code>${esc(a.sha256.slice(0, 12))}…</code>` : "";
    return `<div class="asset-row">
      <span class="asset-ico" aria-hidden="true">${assetIcon(a.name)}</span>
      <div class="asset-info"><span class="asset-name">${esc(a.name)}</span><span class="asset-size">${esc(fmtBytes(a.size))} · ${esc(fmtInt(a.size))} B${hashShort}</span></div>
      <div class="asset-links">
        ${a.url ? `<a class="btn btn-sm btn-soft" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">Pobierz <span aria-hidden="true">↓</span></a>` : ""}
        ${a.sha256 ? `<button class="copy-mini" type="button" data-copy="${esc(a.sha256)}" data-copied-label="Skopiowano ✓">Kopiuj SHA-256</button>` : ""}
      </div>
    </div>`;
  }

  function postCard(post) {
    const accent = postAccent(post);
    const isRel = post.kind === "release";
    const body = bodyForDisplay(post);
    return `<article class="post-card accent-${accent}">
      <div class="post-banner">
        <div class="post-banner-meta">
          <span class="badge">${isRel ? "Wydanie" : "Wpis"}</span>
          ${post.version ? `<span class="version-tag">v${esc(post.version)}</span>` : ""}
          ${post.pinned ? `<span class="badge badge-gold">★ Polecane</span>` : ""}
        </div>
        <div class="post-glyph" aria-hidden="true">${postGlyph(isRel)}</div>
      </div>
      <div class="post-body">
        <div class="post-meta"><span class="post-cat">${esc(post.category || "Aktualności")}</span><span>${esc(fmtDate(post.date))}</span><span>· ${readingMinutes(body)} min czytania</span></div>
        <h3 class="post-title"><a href="${postUrl(post)}">${esc(post.title)}</a></h3>
        <p class="post-excerpt">${esc(post.excerpt || "")}</p>
        <a class="post-more" href="${postUrl(post)}">Czytaj wpis <span aria-hidden="true">→</span></a>
      </div>
    </article>`;
  }

  function emptyStateHtml(icon, title, text) {
    return `<div class="empty-state"><div class="empty-ico" aria-hidden="true">${icon}</div><strong>${esc(title)}</strong><span>${esc(text)}</span></div>`;
  }


  // ---------- Strona główna ----------

  function initHome() {
    const releaseBox = $("#home-release");
    if (releaseBox && DATA.latest) {
      const r = DATA.latest;
      const post = newsForRelease(r.tag);
      const assets = (r.assets || []).map(assetRowHtml).join("");
      releaseBox.innerHTML = `<div class="card release-spotlight reveal">
        <div class="spot-copy">
          <div class="hero-badges"><span class="badge badge-accent">Najnowsze wydanie</span><span class="badge badge-green"><span class="dot"></span> ${esc(r.tag)}</span><span class="badge">${esc(fmtDate(r.date))}</span></div>
          <h3>${esc(r.name)} — <span class="grad-text">${esc(r.title)}</span></h3>
          <p>${esc(r.excerpt)}</p>
          <div class="spot-actions">
            ${post ? `<a class="btn btn-primary" href="${postUrl(post)}">Czytaj o wydaniu <span aria-hidden="true">→</span></a>` : ""}
            <a class="btn btn-ghost" href="pobierz.html">Pobierz pliki</a>
            <a class="btn btn-ghost" href="changelog.html#${anchorForTag(r.tag)}">Changelog</a>
          </div>
        </div>
        <div class="spot-assets">${assets}</div>
      </div>`;
    }
    const newsBox = $("#home-news");
    if (newsBox && Array.isArray(DATA.news) && DATA.news.length) {
      newsBox.innerHTML = DATA.news.slice(0, 3).map(postCard).join("");
    }
  }

  // ---------- Aktualności ----------

  function initNews() {
    const filters = $("#news-filters");
    const grid = $("#news-grid");
    if (!filters || !grid) return;
    const featuredBox = $("#news-featured");
    const emptyBox = $("#news-empty");
    const countBox = $("#news-count");
    const input = $("#news-search");
    const all = Array.isArray(DATA.news) ? DATA.news : [];
    const cats = Array.isArray(DATA.categories) && DATA.categories.length ? DATA.categories : ["Wszystkie"];
    const params = new URLSearchParams(location.search);
    const wantedCat = params.get("kategoria");
    const state = { cat: cats.includes(wantedCat) ? wantedCat : "Wszystkie", q: params.get("szukaj") || "" };
    if (input) input.value = state.q;
    filters.innerHTML = cats.map((c) => `<button class="chip${c === state.cat ? " active" : ""}" type="button" data-cat="${esc(c)}" aria-pressed="${c === state.cat}">${esc(c)}</button>`).join("");

    const matches = (p) => {
      if (state.cat !== "Wszystkie") {
        const hay = [p.category, ...(p.tags || [])];
        if (!hay.includes(state.cat)) return false;
      }
      const q = normalize(state.q).trim();
      if (!q) return true;
      const text = normalize([p.title, p.excerpt, p.category, ...(p.tags || []), p.version || "", p.body || ""].join(" "));
      return q.split(/\s+/).every((w) => text.includes(w));
    };

    const sync = () => {
      try {
        const u = new URL(location.href);
        if (state.cat !== "Wszystkie") u.searchParams.set("kategoria", state.cat); else u.searchParams.delete("kategoria");
        if (state.q.trim()) u.searchParams.set("szukaj", state.q); else u.searchParams.delete("szukaj");
        history.replaceState(null, "", u);
      } catch { /* starsza przeglądarka */ }
    };

    const render = () => {
      const list = all.filter(matches);
      const isDefault = state.cat === "Wszystkie" && !state.q.trim();
      const featured = isDefault ? list[0] : null;
      const rest = featured ? list.slice(1) : list;
      if (featuredBox) {
        featuredBox.innerHTML = featured ? `<div class="news-featured accent-${postAccent(featured)}">${postCard(featured)}</div>` : "";
        featuredBox.classList.toggle("hidden", !featured);
      }
      grid.innerHTML = rest.map((p) => postCard(p)).join("");
      if (emptyBox) emptyBox.classList.toggle("hidden", list.length > 0);
      if (countBox) {
        countBox.textContent = !list.length
          ? "Brak wpisów spełniających kryteria."
          : isDefault
            ? `${all.length} ${plural(all.length, "wpis", "wpisy", "wpisów")} — polecany i najnowsze na górze.`
            : `${list.length} ${plural(list.length, "wpis", "wpisy", "wpisów")}${state.cat !== "Wszystkie" ? ` w kategorii „${state.cat}”` : ""}${state.q.trim() ? ` dla zapytania „${state.q.trim()}”` : ""}.`;
      }
      $$(".chip", filters).forEach((b) => {
        const on = b.dataset.cat === state.cat;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      sync();
    };

    filters.addEventListener("click", (e) => {
      const b = e.target.closest(".chip");
      if (!b) return;
      state.cat = b.dataset.cat;
      render();
    });
    if (input) input.addEventListener("input", () => { state.q = input.value; render(); });
    render();
  }

  // ---------- Czytnik artykułu ----------

  function initArticle() {
    const root = $("#article-root");
    if (!root) return;
    const list = Array.isArray(DATA.news) ? DATA.news : [];
    const params = new URLSearchParams(location.search);
    const id = params.get("wpis") || params.get("id") || "";
    const post = id ? list.find((p) => p.id === id) : list[0];
    if (!post) {
      document.title = "Nie znaleziono wpisu — FLARUNO";
      root.innerHTML = `<div class="not-found"><div><div class="nf-code grad-text">404</div><h1>Nie znaleziono wpisu</h1><p>${id ? `Wpis o identyfikatorze „${esc(id)}” nie istnieje lub został przeniesiony.` : "Brak wpisów do wyświetlenia."} Zajrzyj na listę aktualności.</p><div class="nf-actions"><a class="btn btn-primary" href="aktualnosci.html">Wszystkie aktualności</a><a class="btn btn-ghost" href="index.html">Strona główna</a></div></div></div>`;
      return;
    }

    const idx = list.indexOf(post);
    const newer = list[idx - 1];
    const older = list[idx + 1];
    const accent = postAccent(post);
    const bodyMd = bodyForDisplay(post);
    const minutes = readingMinutes(bodyMd);
    const isRel = post.kind === "release";
    const tags = [...new Set([post.category, ...(post.tags || [])].filter(Boolean))];

    document.title = `${post.title} — FLARUNO`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", post.excerpt || post.title);

    let releaseBox = "";
    if (isRel) {
      const rel = (DATA.releases || []).find((r) => r.tag === post.releaseTag) || null;
      if (rel) {
        releaseBox = `<div class="article-release-box">
          <h3>Pliki wydania ${esc(rel.tag)}</h3>
          <div class="release-assets">${rel.assets.map(assetRowHtml).join("")}</div>
          <div class="release-foot">
            <span>Opublikowano ${esc(fmtDate(rel.date))} · sumy kontrolne w SHA256SUMS.txt</span>
            <span class="foot-links"><a href="pobierz.html">Pobierz</a><a href="changelog.html#${anchorForTag(rel.tag)}">W changelogu</a><a href="${esc(rel.htmlUrl)}" target="_blank" rel="noopener noreferrer">GitHub Releases ↗</a></span>
          </div>
        </div>`;
      }
    }

    const neighbor = (p, cls, label) => p ? `<a class="${cls}" href="${postUrl(p)}"><span class="nav-label">${label}</span><span class="nav-title">${esc(p.title)}</span></a>` : "";
    const navHtml = (newer || older) ? `<nav class="article-nav" aria-label="Kolejne wpisy">${neighbor(newer, "prev", "← Nowszy wpis")}${neighbor(older, "next", "Starszy wpis →")}</nav>` : "";

    root.innerHTML = `<article class="article-head">
        <div class="article-head-inner">
          <nav class="breadcrumbs" aria-label="Ścieżka"><a href="index.html">Start</a><span class="sep">/</span><a href="aktualnosci.html">Aktualności</a><span class="sep">/</span><span>${esc(post.category || "Wpis")}</span></nav>
          <div class="post-meta">
            <span class="post-cat">${esc(isRel ? "Wydanie" : (post.category || "Aktualności"))}</span>
            <span>${esc(fmtDate(post.date))}</span>
            <span>· ${minutes} min czytania</span>
            ${post.version ? `<span class="version-tag">${esc(post.version)}</span>` : ""}
          </div>
          <h1>${esc(post.title)}</h1>
          <p class="lead">${esc(post.excerpt || "")}</p>
        </div>
        <div class="article-banner accent-${accent}">
          <div class="article-banner-meta">
            <span class="badge">${esc(isRel ? "Wydanie" : (post.category || "Wpis"))}</span>
            ${(post.tags || []).filter((t) => t !== post.category).slice(0, 3).map((t) => `<span class="badge">${esc(t)}</span>`).join("")}
          </div>
          <div class="article-glyph" aria-hidden="true">${postGlyph(isRel)}</div>
        </div>
      </article>
      <div class="article-layout">
        <a class="article-back" href="aktualnosci.html"><span aria-hidden="true">←</span> Wszystkie aktualności</a>
        <div class="article-body md">${renderMarkdown(bodyMd)}</div>
        <div class="article-tags"><span class="label">Tagi:</span>${tags.map((t) => `<a class="tag-chip" href="aktualnosci.html?kategoria=${encodeURIComponent(t)}">${esc(t)}</a>`).join("")}</div>
        ${releaseBox}
        ${navHtml}
      </div>`;
  }

  // ---------- Changelog ----------

  function releaseCard(r) {
    const isLatest = DATA.latest && r.tag === DATA.latest.tag;
    const post = newsForRelease(r.tag);
    const anchor = anchorForTag(r.tag);
    const md = bodyForDisplay({ ...r, kind: "release", title: `${r.name} — ${r.title}`, body: r.body });
    const assets = r.assets || [];
    const tags = (r.tags || []).filter((t) => t !== "Wydania");
    return `<article class="card release-card" id="${anchor}" data-tags="${esc((r.tags || []).join("|"))}">
      <div class="release-head">
        <span class="release-version">${esc(r.tag)}</span>
        <div class="release-heading">
          <h2 class="release-title">${esc(r.name)} — ${esc(r.title)}</h2>
          <div class="release-meta">
            <span>${esc(fmtDate(r.date))}</span>
            ${isLatest ? `<span class="badge badge-green"><span class="dot"></span> Najnowsze</span>` : ""}
            ${post ? `<span class="badge badge-accent">Wpis na stronie</span>` : ""}
          </div>
        </div>
      </div>
      ${tags.length ? `<div class="release-tags">${tags.map((t) => `<span class="tag-chip">${esc(t)}</span>`).join("")}</div>` : ""}
      <div class="release-body md">${renderMarkdown(md)}</div>
      ${assets.length ? `<div class="release-assets">
        ${assets.map(assetRowHtml).join("")}
        <details class="hash-details">
          <summary>Sumy SHA-256 wszystkich plików (${assets.filter((a) => a.sha256).length})</summary>
          <div class="hash-list">
            ${assets.filter((a) => a.sha256).map((a) => `<div class="hash-row"><span class="h-name">${esc(a.name)}</span><code>${esc(a.sha256)}</code><button class="copy-mini" type="button" data-copy="${esc(a.sha256)}" data-copied-label="Skopiowano ✓">Kopiuj</button></div>`).join("")}
          </div>
        </details>
      </div>` : ""}
      <div class="release-foot">
        <span>${assets.length} ${plural(assets.length, "plik", "pliki", "plików")} · ${esc(fmtDate(r.date))}</span>
        <span class="foot-links">
          ${post ? `<a href="${postUrl(post)}">Wpis na stronie →</a>` : ""}
          <a href="${esc(r.htmlUrl)}" target="_blank" rel="noopener noreferrer">Wydanie na GitHubie ↗</a>
        </span>
      </div>
    </article>`;
  }

  function initChangelog() {
    const listBox = $("#cl-list");
    if (!listBox) return;
    const rail = $("#cl-rail");
    const filters = $("#cl-filters");
    const input = $("#cl-search");
    const countBox = $("#cl-count");
    const emptyBox = $("#cl-empty");
    const releases = Array.isArray(DATA.releases) ? DATA.releases : [];
    const tags = [];
    releases.forEach((r) => (r.tags || []).forEach((t) => { if (t !== "Wydania" && !tags.includes(t)) tags.push(t); }));
    const order = ["Player", "Studio", "Skrypty", "Konta", "Multiplayer", "Wydajność"];
    tags.sort((a, b) => (order.indexOf(a) < 0 ? 99 : order.indexOf(a)) - (order.indexOf(b) < 0 ? 99 : order.indexOf(b)));
    const cats = ["Wszystkie", ...tags];
    const state = { cat: "Wszystkie", q: "" };
    if (filters) filters.innerHTML = cats.map((c) => `<button class="chip${c === "Wszystkie" ? " active" : ""}" type="button" data-cat="${esc(c)}" aria-pressed="${c === "Wszystkie"}">${esc(c)}</button>`).join("");

    let railObs = null;
    const setActiveRail = (anchor) => {
      if (!rail) return;
      $$(".rail-link", rail).forEach((a) => a.classList.toggle("active", a.dataset.anchor === anchor));
    };
    const resetRailObserver = () => {
      if (railObs) railObs.disconnect();
      railObs = null;
      setActiveRail(releases[0] ? anchorForTag(releases[0].tag) : "");
      if (!("IntersectionObserver" in window)) return;
      railObs = new IntersectionObserver((entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActiveRail(hit.target.id);
      }, { rootMargin: "-110px 0px -62% 0px", threshold: 0 });
      $$(".release-card", listBox).forEach((card) => railObs.observe(card));
    };

    const matches = (r) => {
      if (state.cat !== "Wszystkie" && !(r.tags || []).includes(state.cat)) return false;
      const q = normalize(state.q).trim();
      if (!q) return true;
      const text = normalize([r.tag, r.version, r.name, r.title, r.excerpt, r.body, ...(r.tags || [])].join(" "));
      return q.split(/\s+/).every((w) => text.includes(w));
    };

    const render = () => {
      const visible = releases.filter(matches);
      listBox.innerHTML = visible.map(releaseCard).join("");
      if (emptyBox) emptyBox.classList.toggle("hidden", visible.length > 0);
      if (rail) {
        rail.innerHTML = `<div class="rail-title">Wydania (${releases.length})</div>
          <div class="rail-list">${releases.map((r) => `<a class="rail-link${visible.includes(r) ? "" : " is-hidden"}" href="#${anchorForTag(r.tag)}" data-anchor="${anchorForTag(r.tag)}"><span>${esc(r.tag)}</span><small>${esc(fmtDate(r.date, true))}</small></a>`).join("")}</div>
          <p class="rail-note">Kliknij wersję, żeby przejść do wpisu. Przy każdym wydaniu znajdziesz pliki i sumy SHA-256.</p>`;
      }
      if (countBox) {
        countBox.textContent = !visible.length
          ? "Brak wydań spełniających kryteria."
          : visible.length === releases.length
            ? `${releases.length} ${plural(releases.length, "wydanie", "wydania", "wydań")} — od pierwszego publicznego Blockverse 0.2.0 do FLARUNO ${DATA.latest ? DATA.latest.version : ""}.`
            : `Pokazuję ${visible.length} z ${releases.length} wydań${state.cat !== "Wszystkie" ? ` · kategoria „${state.cat}”` : ""}${state.q.trim() ? ` · „${state.q.trim()}”` : ""}.`;
      }
      if (filters) $$(".chip", filters).forEach((b) => { const on = b.dataset.cat === state.cat; b.classList.toggle("active", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
      $$(".code-block pre code[data-hl]", listBox).forEach((code) => { if (code.dataset.hl !== "done") { code.innerHTML = highlightCode(code.textContent, code.closest(".code-block").querySelector(".code-lang")?.textContent || ""); code.dataset.hl = "done"; } });
      resetRailObserver();
    };

    if (filters) filters.addEventListener("click", (e) => {
      const b = e.target.closest(".chip");
      if (!b) return;
      state.cat = b.dataset.cat;
      render();
    });
    if (input) input.addEventListener("input", () => { state.q = input.value; render(); });
    render();
    if (location.hash) {
      const targetId = (() => { try { return decodeURIComponent(location.hash.slice(1)); } catch { return location.hash.slice(1); } })();
      const el = document.getElementById(targetId);
      if (el) requestAnimationFrame(() => el.scrollIntoView());
    }
  }

  // ---------- Pobierz ----------

  function initDownload() {
    const latest = DATA.latest;
    const box = $("#dl-latest");
    if (box && latest) {
      const assets = latest.assets || [];
      const cards = assets.map((a) => {
        const isPlayer = /player/i.test(a.name);
        const isStudio = /studio/i.test(a.name);
        const isMcp = /mcp/i.test(a.name);
        const label = isPlayer ? "FLARUNO Player" : isStudio ? "FLARUNO Studio" : isMcp ? "FLARUNO MCP" : "Sumy kontrolne";
        const desc = isPlayer ? "Katalog gier, granie, konta i multiplayer" : isStudio ? "Edytor 3D, teren, Eksplorator, skrypty i MCP" : isMcp ? "Opcjonalny serwer MCP dla Claude i ChatGPT — ten sam co w Studiu" : "Sumy SHA-256 wszystkich plików wydania";
        const icon = icoSvg(isPlayer ? "gamepad" : isStudio ? "edit" : isMcp ? "cpu" : "file-text");
        const btn = isPlayer ? "btn-primary" : "btn-ghost";
        return `<div class="card dl-card${isPlayer ? " main" : ""}">
          <div class="dl-top"><span class="ico-tile" aria-hidden="true">${icon}</span><div><div class="dl-name">${esc(label)}</div><div class="dl-sub">${esc(a.name)}</div></div></div>
          <p class="dl-desc">${esc(desc)}</p>
          <div class="dl-meta-list">
            <div><span>Wersja</span><span>${esc(latest.tag)}</span></div>
            <div><span>Data wydania</span><span>${esc(fmtDate(latest.date))}</span></div>
            <div><span>Rozmiar</span><span>${esc(fmtBytes(a.size))} · ${esc(fmtInt(a.size))} B</span></div>
          </div>
          <a class="btn ${btn} btn-block" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">Pobierz ${esc(a.name)} <span aria-hidden="true">↓</span></a>
        </div>`;
      }).join("");
      const hashes = assets.filter((a) => a.sha256).map((a) => `<div class="hash-line"><span class="hl-name">${esc(a.name)}</span><code>${esc(a.sha256)}</code><button class="copy-mini" type="button" data-copy="${esc(a.sha256)}" data-copied-label="Skopiowano ✓">Kopiuj</button></div>`).join("");
      box.innerHTML = `<div class="dl-grid">${cards}</div>
        <div class="hash-box dl-hashes">
          <div class="section-head-row"><h3>SHA-256 wydania ${esc(latest.tag)}</h3><a class="section-link" href="${esc(latest.htmlUrl)}" target="_blank" rel="noopener noreferrer">Wydanie na GitHubie ↗</a></div>
          ${hashes}
        </div>`;
    }
    const table = $("#dl-older");
    if (table && Array.isArray(DATA.releases)) {
      const older = DATA.releases.slice(1);
      table.innerHTML = older.length ? older.map((r) => `<tr>
        <td class="ver-cell"><a href="changelog.html#${anchorForTag(r.tag)}"><span class="mono">${esc(r.tag)}</span></a></td>
        <td class="num">${esc(fmtDate(r.date, true))}</td>
        <td>${esc(r.title)}</td>
        <td><div class="tbl-actions">${(r.assets || []).filter((a) => /\.exe$/i.test(a.name)).map((a) => `<a class="btn btn-sm btn-ghost" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">${esc(a.name)} ↓</a>`).join("")}<a class="btn btn-sm btn-soft" href="changelog.html#${anchorForTag(r.tag)}">Szczegóły</a></div></td>
      </tr>`).join("") : `<tr><td colspan="4">Brak starszych wydań.</td></tr>`;
    }
  }

  // ---------- Skrypty i API ----------

  function setupTabs(root) {
    const btns = $$(".tab-btn", root);
    const panels = $$(".tab-panel", root);
    if (!btns.length) return;
    const activate = (id) => {
      btns.forEach((b) => { const on = b.dataset.tab === id; b.setAttribute("aria-selected", on ? "true" : "false"); b.tabIndex = on ? 0 : -1; });
      panels.forEach((p) => { p.hidden = p.dataset.panel !== id; });
    };
    btns.forEach((btn, i) => {
      btn.addEventListener("click", () => activate(btn.dataset.tab));
      btn.addEventListener("keydown", (e) => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
        e.preventDefault();
        let next = i;
        if (e.key === "ArrowRight") next = (i + 1) % btns.length;
        else if (e.key === "ArrowLeft") next = (i - 1 + btns.length) % btns.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = btns.length - 1;
        btns[next].focus();
        activate(btns[next].dataset.tab);
      });
    });
    const initial = btns.find((b) => b.getAttribute("aria-selected") === "true") || btns[0];
    activate(initial.dataset.tab);
  }

  function initScripts() {
    const list = $("#api-list");
    if (list && API.length) {
      const filters = $("#api-filters");
      const input = $("#api-search");
      const stats = $("#api-stats");
      const groups = ["Wszystkie", ...new Set(API.map((item) => item.group))];
      const state = { group: "Wszystkie", q: "" };
      if (filters) filters.innerHTML = groups.map((g) => `<button class="chip${g === "Wszystkie" ? " active" : ""}" type="button" data-group="${esc(g)}" aria-pressed="${g === "Wszystkie"}">${esc(g)}</button>`).join("");
      const langLabel = (l) => l === "both" ? "JS + Lua" : l === "js" ? "JavaScript" : "Lua";
      const render = () => {
        const q = normalize(state.q).trim();
        const words = q ? q.split(/\s+/) : [];
        const items = API.filter((item) => {
          if (state.group !== "Wszystkie" && item.group !== state.group) return false;
          if (!words.length) return true;
          const text = normalize([item.name, item.desc, item.group, item.kind].join(" "));
          return words.every((w) => text.includes(w));
        });
        if (stats) stats.textContent = items.length === API.length
          ? `${API.length} haseł — usługi, instancje, właściwości, Vector3 i Color3, zdarzenia, zadania oraz stare API.`
          : `Pokazuję ${items.length} z ${API.length} haseł${state.group !== "Wszystkie" ? ` · grupa „${state.group}”` : ""}${state.q.trim() ? ` · „${state.q.trim()}”` : ""}.`;
        list.innerHTML = items.length
          ? items.map((item) => `<div class="api-item"><div><div class="api-sig"><span class="api-name">${esc(item.name)}</span></div><div class="api-kind">${esc(item.kind)} · ${esc(item.group)}</div></div><span class="api-lang ${esc(item.lang)}">${esc(langLabel(item.lang))}</span><div class="api-desc">${esc(item.desc)}</div></div>`).join("")
          : emptyStateHtml(icoSvg("search"), "Brak wyników", "Nie znaleziono haseł dla podanej grupy i frazy. Wyczyść wyszukiwanie albo wybierz „Wszystkie”.");
        if (filters) $$(".chip", filters).forEach((b) => { const on = b.dataset.group === state.group; b.classList.toggle("active", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
      };
      if (filters) filters.addEventListener("click", (e) => {
        const b = e.target.closest(".chip");
        if (!b) return;
        state.group = b.dataset.group;
        render();
      });
      if (input) input.addEventListener("input", () => { state.q = input.value; render(); });
      render();
    }
  }

  // ---------- Wspólne: pasek nowości, nawigacja, reveal, kod ----------

  function initNewsbar() {
    const bar = $("[data-newsbar]");
    if (!bar || !DATA.latest) return;
    const r = DATA.latest;
    const post = newsForRelease(r.tag);
    const href = post ? postUrl(post) : (r.htmlUrl || "#");
    const ext = post ? "" : ' target="_blank" rel="noopener noreferrer"';
    bar.innerHTML = `<div class="newsbar-in"><span class="dot-pulse" aria-hidden="true"></span><strong>Nowość</strong><span>FLARUNO ${esc(r.version)} — ${esc(r.title)}</span><a class="newsbar-link" href="${esc(href)}"${ext}>Czytaj wpis <span aria-hidden="true">→</span></a></div>`;
  }

  function fillPlaceholders() {
    const stats = DATA.stats || {};
    const latest = DATA.latest || {};
    const map = {
      latestVersion: stats.latestVersion ? `v${stats.latestVersion}` : "v0.15.0",
      latestTag: stats.latestTag || "v0.15.0",
      latestDate: stats.latestDate ? fmtDate(stats.latestDate) : "31 grudnia 2026",
      latestDateShort: stats.latestDate ? fmtDate(stats.latestDate, true) : "31.12.2026",
      releaseCount: String(stats.releaseCount ?? (DATA.releases || []).length),
      newsCount: String((DATA.news || []).length),
      postCount: String((DATA.news || []).filter((p) => p.kind === "post").length),
      apiCount: String(API.length),
      assetCount: String((latest.assets || []).length),
      updatedAt: DATA.updatedAt ? fmtDate(DATA.updatedAt) : "",
    };
    $$("[data-fill]").forEach((el) => { const k = el.dataset.fill; if (k in map && map[k] !== "") el.textContent = map[k]; });
  }

  function initNav() {
    const toggle = $(".nav-toggle");
    const nav = $("#site-nav");
    if (!toggle || !nav) return;
    const close = () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); };
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", (e) => {
      if (!nav.classList.contains("open")) return;
      if (nav.contains(e.target) || toggle.contains(e.target)) return;
      close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("open")) { close(); toggle.focus(); }
    });
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) close(); });
    window.addEventListener("resize", () => { if (window.innerWidth > 900) close(); });
  }

  function initSearchShortcut() {
    document.addEventListener("keydown", (e) => {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
      const input = $("[data-site-search]");
      if (!input) return;
      e.preventDefault();
      input.focus();
      if (typeof input.select === "function") input.select();
    });
  }

  function enhanceCode(root) {
    $$("pre code[data-lang]", root).forEach((code) => {
      if (code.dataset.hl === "1" || code.dataset.hl === "done") return;
      const lang = code.dataset.lang || "";
      code.innerHTML = highlightCode(code.textContent, lang);
      code.dataset.hl = "done";
    });
  }

  function initReveal() {
    const els = $$(".reveal:not(.in)");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
    document.documentElement.classList.add("js-reveal");
    const vh = window.innerHeight || document.documentElement.clientHeight || 800;
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        obs.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.05 });
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) el.classList.add("in");
      else io.observe(el);
    });
  }

  function init() {
    wireCopyButtons();
    initNav();
    initNewsbar();
    fillPlaceholders();
    initHome();
    initNews();
    initArticle();
    initChangelog();
    initDownload();
    initScripts();
    enhanceCode(document);
    $$(".code-tabs").forEach(setupTabs);
    initSearchShortcut();
    initReveal();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
