/* =====================================================================
   APP.JS : merender semua halaman dari file di folder data/.
   Tidak perlu diubah untuk update isi. Ubah data/*.js saja.
   ===================================================================== */
(function () {
  "use strict";

  var site = window.SITE || {};
  var ui = site.ui || {};
  var page = document.body.getAttribute("data-page") || "home";
  var LANG_KEY = "d04-lang";
  var lang = "id";
  try { lang = localStorage.getItem(LANG_KEY) || "id"; } catch (e) { /* abaikan */ }
  if (lang !== "en") lang = "id";
  document.documentElement.lang = lang;

  /* ---------- Helper ---------- */
  function t(v) {
    if (v == null) return "";
    if (typeof v === "string" || typeof v === "number") return String(v);
    return v[lang] != null ? v[lang] : (v.id != null ? v.id : v.en || "");
  }
  function number(n) { return Number(n).toLocaleString(lang === "id" ? "id-ID" : "en-US"); }
  function fill(text) {
    var s = window.PATCH_STATS || {};
    return t(text).replace(/\{(\w+)\}/g, function (m, k) { return s[k] != null ? number(s[k]) : m; });
  }
  function h(tag, attrs) {
    var parts = tag.split("."), el = document.createElement(parts[0] || "div");
    if (parts.length > 1) el.className = parts.slice(1).join(" ");
    if (attrs) for (var k in attrs) {
      var v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "on") { for (var ev in v) el.addEventListener(ev, v[ev]); }
      else if (k === "html") el.innerHTML = v;
      else if (k === "class") el.className += " " + v;
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { add(el, x); }); return; }
    el.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
  }
  function statusPill(s) { return h("span.pill.s-" + s, null, t((ui.status || {})[s] || s)); }
  function waLink(text) { return "https://wa.me/" + site.whatsapp + "?text=" + encodeURIComponent(text); }
  function fmtDate(d) {
    var dt = new Date(d + "T00:00:00");
    return { d: dt.getDate(), m: dt.toLocaleDateString(lang === "id" ? "id-ID" : "en-GB", { month: "short", year: "numeric" }) };
  }
  var toastEl;
  function toast(msg) {
    if (!toastEl) { toastEl = h("div.toast", { role: "status" }); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add("is-on");
    clearTimeout(toast._t); toast._t = setTimeout(function () { toastEl.classList.remove("is-on"); }, 1400);
  }
  function copyText(text, btn) {
    function done() {
      toast(t(ui.dbCopied) + ": " + text);
      if (btn) { btn.classList.add("is-copied"); setTimeout(function () { btn.classList.remove("is-copied"); }, 900); }
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
    function fallback() {
      var ta = h("textarea", { style: "position:fixed;opacity:0" }); ta.value = text; document.body.appendChild(ta);
      ta.select(); try { document.execCommand("copy"); } catch (e) { /* abaikan */ } document.body.removeChild(ta); done();
    }
  }
  function copyBtn(text, cls) {
    var b = h("button.copy" + (cls ? "." + cls : ""), { type: "button", title: t(ui.dbCopyHint) }, String(text));
    b.addEventListener("click", function (e) { e.stopPropagation(); copyText(String(text), b); });
    return b;
  }
  function sectionHead(kicker, title, text, side) {
    return h("div.section-head", null,
      h("div", null, kicker ? h("p.kicker", null, kicker) : null, h("h2", null, title), text ? h("p", null, text) : null),
      side || null);
  }
  function pageHead(crumb, title, lead, side) {
    return h("header.page-head", null,
      h("div", null,
        h("div.crumb", null, h("img", { src: "assets/img/d04-logo.svg", alt: "D04" }), h("span.sep"), h("p.kicker", null, crumb)),
        h("h1.display", null, title),
        lead ? h("p.lead", null, lead) : null),
      side ? h("div.side", null, side) : null);
  }
  function wordmark() { return h("span.wordmark", null, "DZERO", h("b", null, "FOUR")); }

  /* ---------- Header & footer ---------- */
  var navItems = site.nav || [];
  function header() {
    var idx = 0;
    navItems.forEach(function (n, i) { if (n.page === page || (page === "tool" && n.page === "tools")) idx = i; });
    function go(d) { var n = navItems[(idx + d + navItems.length) % navItems.length]; location.href = n.href; }
    var bar = h("nav.tabbar", { "aria-label": "Menu" }, navItems.map(function (n, i) {
      return h("a.tab" + (i === idx ? ".is-active" : ""), { href: n.href, "aria-current": i === idx ? "page" : null }, t(n.label));
    }));
    var head = h("header.site-head", null,
      h("div.wrap.head-row", null,
        h("a.brand", { href: "index.html", "aria-label": "Dzerofour Home" },
          h("img", { src: "assets/img/d04-logo.svg", alt: "" }),
          h("span.brand-text", null, wordmark(), h("small", null, "Patch 1.0 · Overhaul Edition"))),
        h("div.tabs", null,
          h("button.bumper", { type: "button", title: "Q", on: { click: function () { go(-1); } } }, "LB"),
          bar,
          h("button.bumper", { type: "button", title: "E", on: { click: function () { go(1); } } }, "RB")),
        h("div.head-tools", null,
          h("button.lang-btn", { type: "button", title: t(ui.langTitle), on: { click: function () {
            lang = lang === "id" ? "en" : "id";
            try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* abaikan */ }
            location.reload();
          } } }, t(ui.lang)))));
    document.addEventListener("keydown", function (e) {
      if (e.target.closest && e.target.closest("input, textarea")) return;
      if (document.querySelector(".lightbox.is-open")) return;
      if (e.key === "q" || e.key === "Q") go(-1);
      if (e.key === "e" || e.key === "E") go(1);
    });
    var active = bar.querySelector(".is-active");
    if (active) setTimeout(function () { bar.scrollLeft = active.offsetLeft - 40; }, 0);
    return head;
  }

  function footer() {
    var vis = site.counter && site.counter.enabled
      ? h("span.visitor", null, t(ui.visitors), h("b", { "data-visitors": "" }, "···")) : null;
    return h("footer.site-foot", null,
      h("div.wrap", null,
        h("div.prompt-bar", null,
          h("div.prompts", null,
            h("span.kb", null, h("kbd.sq", null, "Q"), h("kbd.sq", null, "E"), lang === "id" ? "Pindah tab" : "Switch tab"),
            h("span", null, h("kbd", null, "A"), h("a", { href: waLink(t(ui.waHello)), target: "_blank", rel: "noopener" }, "WhatsApp")),
            h("span", null, h("kbd", null, "B"), h("a", { href: site.facebook, target: "_blank", rel: "noopener" }, "Facebook")),
            h("span", null, h("kbd", null, "Y"), h("a", { href: site.github, target: "_blank", rel: "noopener" }, "GitHub"))),
          h("div.foot-brand", null, wordmark(), h("small", null, "Patch 1.0 · Overhaul Edition"))),
        h("div.foot-main", null,
          h("div", null,
            h("p", null, "© " + new Date().getFullYear() + " " + site.brand + " · " + site.author),
            h("p", { style: "margin-top:10px" }, t(ui.disclaimer))),
          h("div.foot-links", null, vis,
            h("a.btn.btn-sm.btn-mint", { href: waLink(t(ui.waHello)), target: "_blank", rel: "noopener" }, t(ui.contactTitle))))));
  }

  function initVisitors() {
    var cfg = site.counter;
    if (!cfg || !cfg.enabled || !window.fetch) return;
    var key = "d04-v2-count", sess = "d04-v2-session", base = Number(cfg.baseCount) || 0;
    function show(n) { Array.prototype.forEach.call(document.querySelectorAll("[data-visitors]"), function (el) { el.textContent = number(n + base); }); }
    try {
      var c = Number(localStorage.getItem(key)); if (c > 0) show(c);
      if (sessionStorage.getItem(sess) === "1" && c > 0) return;
    } catch (e) { /* abaikan */ }
    fetch("https://events.vercount.one/api/v2/log", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: cfg.url }) })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (r) {
        var p = r && r.data ? r.data : r; var n = p && (typeof p.site_pv === "number" ? p.site_pv : p.page_pv);
        if (typeof n === "number") { show(n); try { localStorage.setItem(key, n); sessionStorage.setItem(sess, "1"); } catch (e) { /* abaikan */ } }
      }).catch(function () { /* abaikan */ });
  }

  /* ---------- Lightbox ---------- */
  var lb = null;
  function openLightbox(items, index) {
    if (!lb) {
      var img = h("img", { alt: "" }), cap = h("div.lb-caption"), count = h("span.count");
      var el = h("div.lightbox", { role: "dialog", "aria-modal": "true" },
        h("div.lb-bar", null, count, h("button.btn.btn-sm", { type: "button", on: { click: close } }, "✕ " + t(ui.close))),
        h("div.lb-stage", null, img,
          h("button.lb-nav.lb-prev", { type: "button", "aria-label": t(ui.prev), on: { click: function () { step(-1); } } }, "‹"),
          h("button.lb-nav.lb-next", { type: "button", "aria-label": t(ui.next), on: { click: function () { step(1); } } }, "›")),
        cap);
      el.addEventListener("click", function (e) { if (e.target === el || e.target.classList.contains("lb-stage")) close(); });
      document.body.appendChild(el);
      lb = { el: el, img: img, cap: cap, count: count, items: [], i: 0 };
      document.addEventListener("keydown", function (e) {
        if (!lb.el.classList.contains("is-open")) return;
        if (e.key === "Escape" || e.key === "b" || e.key === "B") close();
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      });
      var sx = null;
      el.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
      el.addEventListener("touchend", function (e) { if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); sx = null; });
    }
    function show() {
      var it = lb.items[lb.i];
      lb.img.src = it.src; lb.img.alt = it.caption || "";
      lb.cap.textContent = it.caption || "";
      lb.count.textContent = (lb.i + 1) + " / " + lb.items.length;
    }
    function step(d) { lb.i = (lb.i + d + lb.items.length) % lb.items.length; show(); }
    function close() { lb.el.classList.remove("is-open"); document.body.style.overflow = ""; }
    lb.items = items; lb.i = index || 0; show();
    lb.el.classList.add("is-open"); document.body.style.overflow = "hidden";
  }
  function shot(src, thumb, caption, list, i) {
    return h("button.shot", { type: "button", on: { click: function () { openLightbox(list, i); } } },
      h("img", { src: thumb || src, alt: caption || "", loading: "lazy" }),
      caption ? h("figcaption", null, caption) : null);
  }

  /* ---------- Bagian bersama ---------- */
  function statsGrid() {
    var P = window.PATCH, S = window.PATCH_STATS || {};
    return h("div.stats", null, (P.stats || []).map(function (s) {
      return h("div.stat", null, h("span.num", null, S[s.key] != null ? number(S[s.key]) : "-"), h("span.label", null, t(s.label)));
    }));
  }
  function counts() {
    var c = { done: 0, testing: 0, progress: 0, planned: 0 };
    (window.PATCH.modules || []).forEach(function (m) { c[m.status] = (c[m.status] || 0) + 1; });
    return c;
  }
  var statusColor = { done: "var(--mint)", testing: "var(--cyan)", progress: "var(--gold)", planned: "var(--locked)" };
  function timeline(list) {
    return h("div.timeline", null, list.map(function (u) {
      var d = fmtDate(u.date);
      return h("article.tl-item", null,
        h("div.tl-date", null, h("span.d", null, d.d), h("span.m", null, d.m)),
        h("div", null, h("div.tag", null, t(u.tag)), h("p", null, fill(u.text))));
    }));
  }
  function sortedUpdates() {
    return (window.UPDATES || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
  }

  /* ---------- HOME ---------- */
  function renderHome(main) {
    var P = window.PATCH, H = site.home || {}, S = window.PATCH_STATS || {};
    main.appendChild(h("section.hero", null,
      h("div.wrap", null,
        h("img.hero-logo", { src: "assets/img/d04-logo.svg", alt: "D04" }),
        h("h1.display.hero-title", null, "DZERO", h("span", { style: "color:var(--mint)" }, "FOUR")),
        h("div.hero-line", null, H.kicker),
        h("p.hero-intro", null, fill(P.intro)),
        h("div.hero-cta", null,
          h("a.btn.btn-mint.press", { href: "progress.html" }, h("span.key", null, "A"), t(H.press)),
          h("a.btn", { href: "showcase.html" }, h("span.key", null, "Y"), t(H.secondary))))));

    var wrap = h("div.wrap");
    main.appendChild(wrap);

    // Statistik
    wrap.appendChild(h("section.section.reveal", null,
      sectionHead("Dzerofour Patch " + P.version + " · " + P.season, lang === "id" ? "Isi patch saat ini" : "What's in the patch", t(ui.updatedOn) + " " + fmtDate(S.updated || "2026-12-04").d + " " + fmtDate(S.updated || "2026-12-04").m),
      statsGrid()));

    // Status board
    var c = counts(), total = (P.modules || []).length, pct = Math.round((c.done / total) * 100);
    var R = 56, C = 2 * Math.PI * R, offs = 0;
    var svg = '<svg width="132" height="132" viewBox="0 0 132 132"><circle cx="66" cy="66" r="' + R + '" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="10"/>';
    ["done", "testing", "progress"].forEach(function (k) {
      var len = (c[k] || 0) / total * C;
      if (len > 0) svg += '<circle cx="66" cy="66" r="' + R + '" fill="none" stroke="' + statusColor[k] + '" stroke-width="10" stroke-linecap="butt" stroke-dasharray="' + (len - 2) + ' ' + C + '" stroke-dashoffset="' + (-offs) + '"/>';
      offs += len;
    });
    svg += "</svg>";
    var now = (P.modules || []).filter(function (m) { return m.status === "testing" || m.status === "progress"; }).slice(0, 5);
    wrap.appendChild(h("section.section.reveal", null,
      h("div.board", null,
        h("div.panel.board-card", null,
          h("p.kicker", null, t(H.statusLabel)),
          h("h2.display", { style: "font-size:clamp(22px,2.6vw,30px);margin:8px 0 22px" }, t(H.statusSoon)),
          h("div.progress-ring", null,
            h("div.ring", { html: svg }, h("span.num", null, c.done, h("small", null, "/" + total))),
            h("ul.legend", null, ["done", "testing", "progress"].map(function (k) {
              return h("li", null, statusPill(k), h("span.num", null, c[k] || 0));
            }))),
          h("div", { style: "margin-top:22px;display:flex;gap:10px;flex-wrap:wrap" },
            h("a.btn.btn-sm", { href: "progress.html" }, t(ui.modulesTitle) + " →"))),
        h("div.panel.board-card", null,
          h("p.kicker", null, t(H.nextTitle)),
          h("div", { style: "margin-top:12px" }, now.map(function (m) {
            return h("div.road-item", null,
              h("div.rt", null, h("strong", null, t(m.name)), statusPill(m.status)),
              h("p", null, fill(m.text).split(". ")[0].replace(/\.$/, "") + "."));
          }))))));

    // Dock
    wrap.appendChild(h("section.section.reveal", null,
      sectionHead(null, t(H.dockTitle)),
      h("div.dock", null, (H.dock || []).map(function (d) {
        return h("a.dock-card", { href: d.href },
          h("img", { src: d.image, alt: "", loading: "lazy" }),
          h("span.go", null, "→"),
          h("p.kicker", null, t(d.kicker)),
          h("h3", null, t(d.title)));
      }))));

    // Update terbaru
    wrap.appendChild(h("section.section.reveal", null,
      sectionHead(null, t(H.updatesTitle), null, h("a.btn.btn-sm", { href: "progress.html#updates" }, t(ui.allUpdates) + " →")),
      timeline(sortedUpdates().slice(0, 4))));

    // Tools
    var tools = (window.PRODUCTS || []).filter(function (p) { return !p.hidden; });
    tools.sort(function (a, b) { return (a.status === "released" ? 0 : 1) - (b.status === "released" ? 0 : 1); });
    wrap.appendChild(h("section.section.reveal", null,
      sectionHead("Prisko Jr Mod", t(H.toolsTitle), t(H.toolsText), h("a.btn.btn-sm", { href: "tools.html" }, "Tools →")),
      h("div.tool-grid", null, tools.slice(0, 3).map(toolCard))));
  }

  /* ---------- PROGRES ---------- */
  function renderProgress(main) {
    var P = window.PATCH, S = window.PATCH_STATS || {};
    var wrap = h("div.wrap"); main.appendChild(wrap);
    var c = counts();
    wrap.appendChild(pageHead(t(ui.progressCrumb), t(ui.progressTitle), fill(P.intro),
      h("div.summary-strip", null, ["done", "testing", "progress"].map(function (k) {
        return h("div.sum", null, h("span.num", null, c[k] || 0), statusPill(k));
      }))));
    wrap.appendChild(h("section.section", null, statsGrid()));

    // Modul per grup
    var groups = P.moduleGroups || [{ id: null, name: "" }];
    wrap.appendChild(h("section.section.reveal", { id: "modules" },
      sectionHead("Dzerofour Patch " + P.version, t(ui.modulesTitle)),
      h("div.mod-groups", null, groups.map(function (g) {
        var mods = (P.modules || []).filter(function (m) { return !g.id || m.group === g.id; });
        if (!mods.length) return null;
        return h("div.mod-group", null, h("h3", null, t(g.name)),
          h("div.mod-list", null, mods.map(function (m) {
            return h("article.mod.s-" + m.status, null,
              h("div.mod-top", null, h("h4", null, t(m.name)), statusPill(m.status)),
              h("p", null, fill(m.text)),
              typeof m.percent === "number" ? h("div.bar", null, h("span", { style: "width:" + m.percent + "%;background:" + (statusColor[m.status] || "var(--mint)") })) : null);
          })));
      }))));

    // Roadmap
    var next = (P.roadmap || []).filter(function (r) { return ["testing", "progress", "planned"].indexOf(r.status) >= 0; });
    var changed = (P.roadmap || []).filter(function (r) { return ["paused", "cancelled"].indexOf(r.status) >= 0; });
    function roadItems(list) {
      return list.map(function (r) {
        return h("div.road-item" + (r.status === "cancelled" ? ".is-cancelled" : ""), null,
          h("div.rt", null, h("strong", null, t(r.name)), statusPill(r.status)),
          h("p", null, fill(r.text)));
      });
    }
    wrap.appendChild(h("section.section.reveal", { id: "roadmap" },
      sectionHead(null, t(ui.roadmapTitle)),
      h("div.road", null,
        h("div.panel.road-col", null, h("h3", null, t(ui.roadmapNext)), roadItems(next)),
        h("div.panel.road-col", null, h("h3", null, t(ui.roadmapChanged)), roadItems(changed)))));

    // Database
    var D = P.database;
    if (D) {
      wrap.appendChild(h("section.section.reveal", { id: "database" },
        sectionHead(null, t(D.title), t(D.text)),
        h("div.panel.table-wrap", null, h("table.d04", null,
          h("thead", null, h("tr", null, h("th", null, ""), h("th", null, t(ui.colStock)), h("th", null, t(ui.colNow)), h("th", null, t(ui.colLimit)))),
          h("tbody", null, D.rows.map(function (r) {
            var now = S[r.key];
            var max = r.limit || Math.max(now || 0, r.original || 0);
            return h("tr", null,
              h("td", null, h("div.grow", null, h("strong", null, t(r.label)),
                h("div.bar", null,
                  h("span", { style: "width:" + Math.min(100, (r.original || 0) / max * 100) + "%;background:var(--locked)" }),
                  h("span", { style: "width:" + Math.max(0, Math.min(100, ((now || 0) - (r.original || 0)) / max * 100)) + "%;background:var(--mint)" })))),
              h("td.n.muted", null, r.original != null ? number(r.original) : "-"),
              h("td.n.hi", null, now != null ? number(now) : "-"),
              h("td.n", null, r.limit ? number(r.limit) : "-"));
          }))))));
    }

    // Update
    var all = sortedUpdates(), LIMIT = 8, expanded = false;
    var holder = h("div");
    var more = h("button.btn.btn-sm", { type: "button", style: "margin-top:14px" });
    function draw() {
      holder.innerHTML = ""; holder.appendChild(timeline(expanded ? all : all.slice(0, LIMIT)));
      more.textContent = expanded ? t(ui.lessUpdates) : t(ui.allUpdates) + " (" + all.length + ")";
      more.style.display = all.length > LIMIT ? "" : "none";
    }
    more.addEventListener("click", function () { expanded = !expanded; draw(); });
    draw();
    wrap.appendChild(h("section.section.reveal", { id: "updates" }, sectionHead(null, t(ui.updatesTitle)), holder, more));
  }

  /* ---------- KOMPETISI ---------- */
  function renderCompetitions(main) {
    var P = window.PATCH, S = window.PATCH_STATS || {}, F = P.formats || {}, L = window.LEAGUES || { regions: [] };
    var wrap = h("div.wrap"); main.appendChild(wrap);
    wrap.appendChild(pageHead(t(ui.compCrumb), t(ui.compTitle), t(F.text),
      h("div.summary-strip", null,
        h("div.sum", null, h("span.num", null, number(S.competitions || 0)), h("span.muted", null, t(ui.compTitle))),
        h("div.sum", null, h("span.num", { style: "color:var(--mint)" }, number(S.newCompetitions || 0)), h("span.muted", null, t(ui.isNew))))));

    // Format
    var cmp = F.compare;
    wrap.appendChild(h("section.section.reveal", { id: "formats" },
      sectionHead(null, t(F.title || ui.formatsTitle)),
      cmp ? h("div.panel.compare", null,
        h("h3", null, t(cmp.title)),
        h("div.table-wrap", null, h("table.d04", null,
          h("thead", null, h("tr", null, h("th", null, ""), h("th", null, t(cmp.before)), h("th", { style: "color:var(--mint)" }, t(cmp.after)))),
          h("tbody", null, cmp.rows.map(function (r) {
            return h("tr", null, h("td", null, h("strong", null, t(r.label))), h("td.muted", null, t(r.before)), h("td.hi", null, h("strong", null, t(r.after))));
          })))),
        h("p.note", null, t(cmp.note))) : null,
      h("div.format-grid", null, (F.items || []).map(function (f) {
        return h("article.format", null,
          h("div.mod-top", null, h("h4", null, t(f.name)), statusPill(f.status)),
          h("div.facts", null, (f.facts || []).map(function (x) { return h("span", null, t(x)); })),
          h("p", null, t(f.text)));
      }))));

    // Kompetisi baru
    var N = P.competitionsList;
    if (N) wrap.appendChild(h("section.section.reveal", { id: "new" },
      sectionHead(t(ui.newCompsTitle), fill(N.title), t(N.text)),
      h("div.newcomp", null, N.items.map(function (g) {
        return h("div.grp", null, h("h4", null, t(g.group)), h("ul", null, g.items.map(function (x) { return h("li", null, x); })));
      })),
      N.note ? h("p.muted", { style: "margin-top:14px" }, t(N.note)) : null));

    // Browser liga
    var regions = L.regions || [];
    if (regions.length) {
      var listEl = h("div.panel.lb-list"), detail = h("div.panel.lb-detail");
      var flat = [];
      regions.forEach(function (r) { (r.leagues || []).forEach(function (l) { flat.push({ region: r, league: l }); }); });
      var chips = h("div.chip-row", { style: "margin-bottom:14px" });
      var activeRegion = "all", activeIdx = 0;
      function drawChips() {
        chips.innerHTML = "";
        [{ id: "all", name: ui.all }].concat(regions).forEach(function (r) {
          chips.appendChild(h("button.chip" + (activeRegion === r.id ? ".is-active" : ""), { type: "button", on: { click: function () { activeRegion = r.id; activeIdx = 0; drawChips(); drawList(); } } }, t(r.name)));
        });
      }
      function visible() { return flat.filter(function (x) { return activeRegion === "all" || x.region.id === activeRegion; }); }
      function drawList() {
        listEl.innerHTML = "";
        var vis = visible(), last = null;
        vis.forEach(function (x, i) {
          if (activeRegion === "all" && last !== x.region.id) { listEl.appendChild(h("div.lb-group-label", null, t(x.region.name))); last = x.region.id; }
          listEl.appendChild(h("button.lb-item" + (i === activeIdx ? ".is-active" : ""), { type: "button", on: { click: function () { activeIdx = i; drawList(); } } },
            h("span", null, x.league.name, x.league.isNew ? h("span.new", null, t(ui.isNew)) : null),
            h("span.count", null, x.league.clubs || (x.league.teams || []).length)));
        });
        drawDetail(vis[activeIdx]);
      }
      function drawDetail(x) {
        detail.innerHTML = "";
        if (!x) return;
        var l = x.league, teams = l.teams || [];
        detail.appendChild(h("p.kicker", null, t(x.region.name)));
        detail.appendChild(h("h3", { style: "margin-top:8px" }, l.name));
        detail.appendChild(h("p.muted", { style: "margin:8px 0 0" }, (l.country ? t(l.country) + " · " : "") + number(teams.length) + " " + (x.region.id === "national" ? t(ui.teams) : t(ui.clubs))));
        if (l.cups && l.cups.length) detail.appendChild(h("div.facts", null, l.cups.map(function (c) { return h("span", null, t(c)); })));
        detail.appendChild(h("div.club-grid", null, teams.map(function (tm, i) { return h("div.club", null, h("span.i", null, i + 1), typeof tm === "string" ? tm : t(tm.name || tm)); })));
        if (window.innerWidth < 860) detail.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      drawChips(); drawList();
      wrap.appendChild(h("section.section.reveal", { id: "leagues" },
        sectionHead(null, t(ui.leaguesTitle), t(ui.leaguesText)),
        chips, h("div.league-browser", null, listEl, detail)));
    }

    // Bukti di game
    var G = P.gallery;
    if (G) {
      var gl = G.items.map(function (g) { return { src: g.image, caption: t(g.caption) }; });
      wrap.appendChild(h("section.section.reveal", { id: "gallery" },
        sectionHead(null, t(G.title), t(G.text)),
        h("div.sc-grid", null, G.items.map(function (g, i) { return shot(g.image, g.image, t(g.caption), gl, i); }))));
    }
  }

  /* ---------- SHOWCASE ---------- */
  function renderShowcase(main) {
    var SC = window.SHOWCASE || { groups: [] };
    var wrap = h("div.wrap"); main.appendChild(wrap);
    var total = SC.groups.reduce(function (n, g) { return n + g.items.length; }, 0);
    wrap.appendChild(pageHead(t(ui.showcaseCrumb), t(ui.showcaseTitle), t(ui.showcaseText),
      h("div.summary-strip", null,
        h("div.sum", null, h("span.num", null, SC.groups.length), h("span.muted", null, "mode")),
        h("div.sum", null, h("span.num", null, total), h("span.muted", null, t(ui.screens))))));

    if (SC.video) wrap.appendChild(h("section.panel.sc-feature.reveal", null,
      h("video", { src: SC.video.file, poster: SC.video.poster, controls: true, muted: true, playsinline: true, preload: "none", loop: true }),
      h("div.txt", null, h("p.kicker", null, "Boot · CI"), h("h3", null, t(SC.video.title)), h("p", null, t(SC.video.text)))));

    var chips = h("div.chip-row");
    var bar = h("div.sc-chips", null, chips);
    wrap.appendChild(h("div", { style: "margin-top:28px" }, bar));
    var all = [];
    SC.groups.forEach(function (g) { g.items.forEach(function (it) { all.push({ src: "assets/img/showcase/" + it.file + ".jpg", caption: t(g.name) + " · " + t(it.caption) }); }); });
    var k = 0, sections = [];
    SC.groups.forEach(function (g) {
      var start = k;
      var sec = h("section.sc-group.reveal", { id: "sc-" + g.id },
        h("div.sc-group-head", null,
          h("div", null, h("p.kicker", null, g.items.length + " " + t(ui.screens)), h("h3", null, t(g.name)), g.text ? h("p", null, t(g.text)) : null),
          statusPill(g.status || "testing")),
        h("div.sc-grid", null, g.items.map(function (it, i) {
          return shot("assets/img/showcase/" + it.file + ".jpg", "assets/img/showcase/thumb/" + it.file + ".jpg", t(it.caption), all, start + i);
        })));
      k += g.items.length;
      sections.push(sec); wrap.appendChild(sec);
      chips.appendChild(h("button.chip", { type: "button", "data-id": g.id, on: { click: function () { sec.scrollIntoView({ behavior: "smooth", block: "start" }); } } }, t(g.name)));
    });
    if (SC.note) wrap.appendChild(h("p.muted", { style: "margin-top:28px;font-size:13px" }, "* " + t(SC.note)));
    // tandai chip aktif saat scroll
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          var id = e.target.id.replace("sc-", "");
          Array.prototype.forEach.call(chips.children, function (c) {
            var on = c.getAttribute("data-id") === id; c.classList.toggle("is-active", on);
            if (on) chips.scrollTo({ left: c.offsetLeft - 20, behavior: "smooth" });
          });
        });
      }, { rootMargin: "-40% 0px -55% 0px" });
      sections.forEach(function (s) { io.observe(s); });
    }
  }

  /* ---------- DATABASE ID ---------- */
  function renderDatabase(main) {
    var wrap = h("div.wrap"); main.appendChild(wrap);
    var DB = window.DATABASE_CATALOG;
    var S = window.PATCH_STATS || {};
    wrap.appendChild(pageHead(t(ui.dbCrumb), t(ui.dbTitle), t(ui.dbIntro),
      DB ? h("span.pill.no-dot", null, t(ui.updatedOn) + " " + fmtDate(DB.updated).d + " " + fmtDate(DB.updated).m) : null));
    if (!DB) { wrap.appendChild(h("div.panel.db-empty", null, t(ui.dbLoading))); return; }
    var teams = DB.teams || {};
    var input = h("input", { type: "search", placeholder: t(ui.dbSearch), autocomplete: "off", "aria-label": t(ui.dbSearch) });
    var groupChips = h("div.chip-row");
    wrap.appendChild(h("div.db-tools", null, h("label.search", null, h("span", { "aria-hidden": "true" }, "⌕"), input, h("kbd", null, "/")), groupChips));
    var colA = h("div.db-scroll"), colB = h("div.db-scroll"), colC = h("div.db-scroll");
    var cntA = h("span.count"), cntB = h("span.count"), cntC = h("span.count"), headC = h("h3", null, t(ui.dbPlayers)), teamHead = h("div");
    wrap.appendChild(h("div.db-grid", null,
      h("div.panel.db-col", null, h("div.db-col-head", null, h("h3", null, t(ui.dbCompetitions)), cntA), colA),
      h("div.panel.db-col", null, h("div.db-col-head", null, h("h3", null, t(ui.dbTeams)), cntB), colB),
      h("div.panel.db-col.players", null, h("div.db-col-head", null, headC, cntC), teamHead, colC)));

    var group = "all", compSel = null, teamSel = null;
    function groupsVisible() { return DB.groups.filter(function (g) { return group === "all" || g.id === group; }); }
    function drawGroups() {
      groupChips.innerHTML = "";
      [{ id: "all", name: ui.all }].concat(DB.groups).forEach(function (g) {
        groupChips.appendChild(h("button.chip" + (group === g.id ? ".is-active" : ""), { type: "button", on: { click: function () { group = g.id; compSel = null; teamSel = null; input.value = ""; drawGroups(); drawComps(); } } }, t(g.name)));
      });
    }
    function drawComps() {
      colA.innerHTML = ""; var n = 0;
      groupsVisible().forEach(function (g) {
        if (group === "all") colA.appendChild(h("div.db-group-label", null, t(g.name)));
        g.competitions.forEach(function (c) {
          n++;
          colA.appendChild(h("button.db-row" + (compSel === c ? ".is-active" : ""), { type: "button", on: { click: function () { compSel = c; teamSel = null; drawComps(); drawTeams(); } } },
            h("span.nm", null, c.name), h("span.sub", null, (c.teams || []).length)));
        });
      });
      cntA.textContent = n;
      if (!compSel) { colB.innerHTML = ""; colB.appendChild(h("div.db-empty", null, t(ui.dbPickComp))); cntB.textContent = ""; drawPlayers(); }
    }
    function drawTeams() {
      colB.innerHTML = "";
      var ids = compSel.teams || [];
      ids.forEach(function (id) {
        var tm = teams[id]; if (!tm) return;
        colB.appendChild(h("button.db-row" + (teamSel === id ? ".is-active" : ""), { type: "button", on: { click: function () { teamSel = id; drawTeams(); drawPlayers(); } } },
          h("span.sub", { style: "min-width:44px" }, id), h("span.nm", null, tm.n), h("span.sub", null, (tm.p || []).length)));
      });
      cntB.textContent = ids.length;
      if (!teamSel) drawPlayers();
    }
    function drawPlayers() {
      colC.innerHTML = ""; teamHead.innerHTML = "";
      headC.textContent = t(ui.dbPlayers);
      if (!teamSel) { colC.appendChild(h("div.db-empty", null, t(ui.dbPickTeam))); cntC.textContent = ""; return; }
      var tm = teams[teamSel];
      teamHead.appendChild(h("div.team-head", null, copyBtn(teamSel, "id"), copyBtn(tm.n)));
      (tm.p || []).forEach(function (p) { colC.appendChild(h("div.pl-row", null, copyBtn(p[0], "id"), copyBtn(p[1]))); });
      cntC.textContent = (tm.p || []).length;
      if (window.innerWidth < 1100) colC.parentNode.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
    var timer;
    function search() {
      var q = norm(input.value.trim());
      if (!q) { teamHead.innerHTML = ""; drawComps(); return; }
      colA.innerHTML = ""; colB.innerHTML = ""; colC.innerHTML = ""; teamHead.innerHTML = "";
      cntA.textContent = ""; cntB.textContent = "";
      var tHits = [], pHits = [], isNum = /^\d+$/.test(q);
      Object.keys(teams).forEach(function (id) {
        var tm = teams[id];
        if ((isNum && id.indexOf(q) === 0) || norm(tm.n).indexOf(q) >= 0) tHits.push(id);
        (tm.p || []).forEach(function (p) {
          if (pHits.length > 300) return;
          if ((isNum && String(p[0]).indexOf(q) === 0) || (!isNum && norm(p[1]).indexOf(q) >= 0)) pHits.push({ team: id, p: p });
        });
      });
      // kompetisi yang cocok
      DB.groups.forEach(function (g) { g.competitions.forEach(function (c) {
        if (norm(c.name).indexOf(q) >= 0) colA.appendChild(h("button.db-row", { type: "button", on: { click: function () { input.value = ""; compSel = c; teamSel = null; drawComps(); drawTeams(); } } }, h("span.nm", null, c.name), h("span.sub", null, c.teams.length)));
      }); });
      if (!colA.children.length) colA.appendChild(h("div.db-empty", null, "—"));
      tHits.slice(0, 200).forEach(function (id) {
        colB.appendChild(h("button.db-row", { type: "button", on: { click: function () { teamSel = id; input.value = ""; drawComps(); colB.innerHTML = ""; drawPlayers(); } } },
          h("span.sub", { style: "min-width:44px" }, id), h("span.nm", null, teams[id].n)));
      });
      if (!tHits.length) colB.appendChild(h("div.db-empty", null, "—"));
      cntB.textContent = tHits.length;
      headC.textContent = t(ui.dbResults);
      cntC.textContent = pHits.length > 300 ? "300+" : pHits.length;
      if (!pHits.length) colC.appendChild(h("div.db-empty", null, t(ui.dbNoResult)));
      pHits.forEach(function (x) {
        colC.appendChild(h("div.pl-row", null, copyBtn(x.p[0], "id"), h("div", { style: "display:flex;gap:8px;align-items:center;min-width:0;flex-wrap:wrap" }, copyBtn(x.p[1]), h("span.muted", { style: "font-size:12px" }, teams[x.team].n))));
      });
    }
    input.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(search, 160); });
    document.addEventListener("keydown", function (e) { if (e.key === "/" && document.activeElement !== input) { e.preventDefault(); input.focus(); } });
    drawGroups(); drawComps();
    var qs = new URLSearchParams(location.search).get("q");
    if (qs) { input.value = qs; search(); }
  }

  /* ---------- TOOLS ---------- */
  function toolCard(p) {
    return h("a.tool-card", { href: "tool.html?id=" + p.id },
      h("div.img", null, h("img", { src: p.image, alt: p.imageAlt || p.name, loading: "lazy" })),
      h("div.body", null,
        h("div.row", null, statusPill(p.status), h("span.ver", null, p.version || "")),
        h("h3", null, p.name),
        h("p", null, t(p.tagline)),
        h("div.row", null,
          p.status === "released" && p.price ? h("span.price", null, lang === "id" ? p.price.idr : p.price.usd) : h("span.muted", { style: "font-size:13px" }, t(ui.status.soon)),
          h("span.kicker", null, t(ui.viewDetail) + " →"))));
  }
  function renderTools(main) {
    var wrap = h("div.wrap"); main.appendChild(wrap);
    var list = (window.PRODUCTS || []).filter(function (p) { return !p.hidden; });
    list.sort(function (a, b) { return (a.status === "released" ? 0 : 1) - (b.status === "released" ? 0 : 1); });
    wrap.appendChild(pageHead(t(ui.toolsCrumb), t(ui.toolsTitle), t(ui.toolsText)));
    wrap.appendChild(h("section.section", null, h("div.tool-grid", null, list.map(toolCard))));
  }
  function renderTool(main) {
    var wrap = h("div.wrap"); main.appendChild(wrap);
    var id = new URLSearchParams(location.search).get("id");
    var p = (window.PRODUCTS || []).filter(function (x) { return x.id === id; })[0];
    if (!p) { wrap.appendChild(pageHead("Tools", t(ui.notFound), null, h("a.btn", { href: "tools.html" }, "← Tools"))); return; }
    document.title = p.name + " | Dzerofour Project";
    var released = p.status === "released";
    var previews = (p.previews || []).map(function (x) { return { src: x.image, caption: t(x.caption) }; });
    if (!previews.length && p.image) previews = [{ src: p.image, caption: p.imageAlt || p.name }];
    wrap.appendChild(h("header.page-head", null,
      h("div", null,
        h("div.crumb", null, h("a", { href: "tools.html" }, h("p.kicker", null, "← Tools")), h("span.sep"), statusPill(p.status), p.version ? h("span.pill.no-dot", null, p.version) : null),
        h("h1.display", null, p.name),
        h("p.lead", null, t(p.tagline)))));
    wrap.appendChild(h("section.tool-hero", null,
      h("div.shot-main", { role: "button", tabindex: "0", on: { click: function () { openLightbox(previews, 0); } } }, h("img", { src: p.image, alt: p.imageAlt || p.name })),
      h("div", null,
        h("p", { style: "color:var(--tx2);font-size:16px;margin:0" }, t(p.summary)),
        p.imageNote ? h("p.muted", { style: "font-size:13px" }, "* " + t(p.imageNote)) : null,
        h("div.panel.buy-box", null,
          released && p.price ? h("div", null, h("div.price", null, lang === "id" ? p.price.idr : p.price.usd), h("p.muted", { style: "margin:8px 0 0;font-size:13px" }, t(ui.priceNote))) : h("p", { style: "margin:0;color:var(--tx2)" }, t(ui.soonText)),
          h("div", { style: "display:flex;gap:10px;flex-wrap:wrap" },
            released ? h("a.btn.btn-mint", { href: waLink(t(ui.waBuy) + " " + p.name), target: "_blank", rel: "noopener" }, h("span.key", null, "A"), t(ui.buy)) : null,
            h("a.btn", { href: waLink(t(ui.waAsk) + " " + p.name), target: "_blank", rel: "noopener" }, t(ui.ask)))))));
    if (p.previews && p.previews.length) wrap.appendChild(h("section.section", null,
      sectionHead(null, t(ui.previews)),
      h("div.thumbs", null, p.previews.map(function (x, i) { return shot(x.image, x.image, t(x.caption), previews, i); }))));
    function listSec(title, items) {
      if (!items || !items.length) return null;
      return h("section.section", null, sectionHead(null, t(title)),
        h("ul.feature-list", null, items.map(function (x) {
          if (x && x.name) return h("li", null, h("strong", { style: "color:var(--tx)" }, t(x.name)), " · " + t(x.text));
          return h("li", null, t(x));
        })));
    }
    var cols = h("div.two-col");
    var left = h("div"), right = h("div");
    add(left, listSec(ui.features, p.features));
    add(right, listSec(ui.modes, p.modes));
    add(right, listSec(ui.sources, p.sources));
    add(right, listSec(ui.requirements, p.requirements));
    cols.appendChild(left); cols.appendChild(right); wrap.appendChild(cols);
    if (p.versions && p.versions.length) wrap.appendChild(h("section.section", null, sectionHead(null, t(ui.versions)),
      h("div.versions", null, p.versions.map(function (v) { return h("div.v", null, h("b", null, v.v), h("span", null, t(v.text))); }))));
    var others = (window.PRODUCTS || []).filter(function (x) { return !x.hidden && x.id !== p.id; });
    if (others.length) wrap.appendChild(h("section.section", null, sectionHead(null, t(ui.otherTools)), h("div.tool-grid", null, others.slice(0, 3).map(toolCard))));
  }

  /* ---------- Jalankan ---------- */
  var root = document.getElementById("app");
  root.appendChild(header());
  var main = h("main", { id: "main" });
  root.appendChild(main);
  try {
    ({ home: renderHome, progress: renderProgress, competitions: renderCompetitions, showcase: renderShowcase, database: renderDatabase, tools: renderTools, tool: renderTool }[page] || renderHome)(main);
  } catch (err) {
    console.error(err);
    main.appendChild(h("div.wrap", null, h("div.panel", { style: "padding:24px;margin:40px 0" }, "Error: " + err.message + " — cek file di folder data/ (F12 > Console).")));
  }
  root.appendChild(footer());
  initVisitors();

  if ("IntersectionObserver" in window) {
    var ro = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); ro.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    Array.prototype.forEach.call(document.querySelectorAll(".reveal"), function (el) { ro.observe(el); });
  } else Array.prototype.forEach.call(document.querySelectorAll(".reveal"), function (el) { el.classList.add("is-in"); });
})();
