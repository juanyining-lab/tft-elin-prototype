/* 互動遊戲主程式：只負責流程與畫面，所有內容來自 config.js */
(function () {
  "use strict";
  const C = window.TFT_CONFIG, S = C.siteConfig, T = window.TFT_TRACK, M = window.TFT_MATCH;
  const Q = C.questions;
  const ORDER = ["home", "bg", "concern", "transition", "s1", "s1fb", "s2", "s2fb", "s3", "s3fb", "bridge", "match", "story", "cta"];
  const SC_SCREEN = { s1: 0, s1fb: 0, s2: 1, s2fb: 1, s3: 2, s3fb: 2 };
  const KEY = S.storageKeys.session;
  const $ = function (s) { return document.querySelector(s); };
  const main = $("#app");
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function fresh() {
    return { screen: "home", bg: null, concerns: [], sel: {}, conf: {}, fired: {}, startedAt: null, runId: null };
  }
  let state = fresh();
  let loadedFromSession = false;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(state)); if (state.runId) sessionStorage.setItem("tft_run_id", state.runId); } catch (e) {} }
  function load() {
    try {
      const raw = sessionStorage.getItem(KEY);
      if (!raw) return;
      const s = JSON.parse(raw);
      if (s && ORDER.indexOf(s.screen) !== -1) { state = Object.assign(fresh(), s); loadedFromSession = true; if (state.startedAt) T.markStart(state.startedAt); }
    } catch (e) {}
  }
  function once(key, val, fn) { const v = JSON.stringify(val); if (state.fired[key] !== v) { state.fired[key] = v; fn(); } }
  function scenarioAt(i) { return Q.scenarios[i]; }
  function answers() { return { background: state.bg, concerns: state.concerns, scenarios: state.conf }; }
  function result() { return M.match(answers(), C); }
  function idx() { return ORDER.indexOf(state.screen); }

  /* ---------------- navigation ---------------- */
  function go(screen, dir) {
    state.screen = screen; save(); render(dir || "fwd");
  }
  function prevOf(screen) {
    const i = ORDER.indexOf(screen);
    if (screen === "match") return "s3fb"; // 跳過轉場
    return ORDER[Math.max(0, i - 1)];
  }
  function back() { if (state.screen !== "home") go(prevOf(state.screen), "back"); }

  /* ---------------- templates ---------------- */
  const ARROW_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5v17l14-8.5z" fill="#fff"/></svg>';
  function btn(action, label, cls, extra) {
    return '<button type="button" class="btn ' + (cls || "") + '" data-action="' + action + '" ' + (extra || "") + ">" + label + "</button>";
  }
  function options(list, type, selected) {
    const role = type === "multi" ? "checkbox" : "radio";
    const full = type === "multi" && selected.length >= Q.concerns.max;
    return '<div class="options" role="' + (type === "multi" ? "group" : "radiogroup") + '" aria-labelledby="qtitle">' + list.map(function (o, i) {
      const on = type === "multi" ? selected.indexOf(o.id) !== -1 : selected === o.id;
      const order = type === "multi" && on && selected.length > 1 && o.id !== "none" ? selected.indexOf(o.id) + 1 : null;
      const key = order ? order : String.fromCharCode(65 + i);
      return '<button type="button" class="opt' + (type === "multi" && full && !on && !o.exclusive ? " is-locked" : "") + '" role="' + role + '" aria-checked="' + on + '" data-action="pick" data-id="' + o.id + '">' +
        '<span class="opt-key">' + key + '</span><span class="opt-label">' + esc(o.label) + "</span></button>";
    }).join("") + "</div>";
  }

  /* 插畫：路徑與替代文字集中在 config.js 的 illustrations */
  function ill(key, cls, extra) {
    const i = C.illustrations[key];
    return '<img' + (cls ? ' class="' + cls + '"' : "") + ' src="' + i.src + '" alt="' + esc(i.alt) + '" decoding="async" ' + (extra || "") + ">";
  }
  /* 引言只在逗號／句號處換行，避免把詞拆開或留下孤字 */
  function phrases(t) { return t.split(/(?<=[，。！？])/).filter(Boolean).map(function (x) { return '<span class="ph">' + esc(x) + "</span>"; }).join(""); }
  function titleLines(t) { const k = t.indexOf("，"); return k === -1 ? esc(t) : esc(t.slice(0, k + 1)) + "<br><em>" + esc(t.slice(k + 1)) + "</em>"; }

  const screens = {
    home: function () {
      const h = C.home;
      return '<section class="screen">' +
        '<span class="kicker">' + esc(h.kicker) + "</span>" +
        '<h1 class="h1" tabindex="-1">' + esc(h.title[0]) + "<br><em>" + esc(h.title[1]) + "</em></h1>" +
        '<p class="sub">' + esc(h.subtitle) + "</p>" +
        '<div class="art hero">' + ill("home", "", 'width="900" height="601"') + "</div>" +
        h.body.map(function (t) { return '<p class="lead">' + esc(t) + "</p>"; }).join("") +
        '<div class="actions"><p class="btn-note meta">' + esc(h.meta) + "</p>" + btn("start", esc(h.cta), "primary") + "</div></section>";
    },
    bg: function () {
      const q = Q.background;
      return '<section class="screen"><span class="tag pink">' + esc(q.label) + "</span>" +
        '<div class="art small">' + ill("background", "", 'width="1000" height="667"') + "</div>" +
        '<h2 class="h2" id="qtitle" tabindex="-1">' + esc(q.title) + "</h2>" +
        options(q.options, "single", state.bg) +
        '<p class="helper">' + esc(q.note) + "</p>" +
        '<div class="actions">' + btn("confirmBg", "下一步 →", "primary", state.bg ? "" : "disabled") + "</div></section>";
    },
    concern: function () {
      const q = Q.concerns, n = state.concerns.filter(function (c) { return c !== "none"; }).length;
      return '<section class="screen"><span class="tag pink">' + esc(q.label) + "</span>" +
        '<h2 class="h2" id="qtitle" tabindex="-1" style="margin-top:12px">' + esc(q.title) + "</h2>" +
        '<p class="hint"><span class="count">' + n + " / " + q.max + "</span><span>" + esc(q.hint) + "</span></p>" +
        options(q.options, "multi", state.concerns) +
        '<p class="helper">' + esc(q.note) + "</p>" +
        '<div class="actions">' + btn("confirmConcern", "下一步 →", "primary", state.concerns.length ? "" : "disabled") + "</div></section>";
    },
    transition: function () {
      const t = Q.transition;
      return '<section class="screen"><figure class="photo story-open">' + ill("transition", "", 'width="756" height="500"') + "</figure>" +
        '<h1 class="h1 t-title" tabindex="-1">' + titleLines(t.title) + "</h1>" +
        '<p class="lead" style="font-size:18px">' + esc(t.body) + "</p>" +
        '<div class="actions">' + btn("toS1", esc(t.cta), "primary") + "</div></section>";
    },
    scenario: function (i) {
      const s = scenarioAt(i), sel = state.sel[s.id] || null;
      return '<section class="screen"><div class="scenario-head"><span class="tag green">' + esc(s.kind) + '</span><span class="tag pink">' + esc(s.time) + "</span></div>" +
        '<figure class="photo scene">' + ill(s.scene, "", 'width="756" height="500"') + "</figure>" +
        '<div class="desc" id="qtitle" tabindex="-1">' + s.description.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + "</div>" +
        options(s.options, "single", sel) +
        '<div class="actions">' + btn("confirmScenario", "確認我的選擇 →", "primary", sel ? "" : "disabled") + "</div></section>";
    },
    feedback: function (i) {
      const s = scenarioAt(i), opt = state.conf[s.id], f = C.scenarioFeedback[s.id][opt], res = C.supportResources[f.supportType];
      const label = s.options.filter(function (o) { return o.id === opt; })[0].label;
      return '<section class="screen" data-fb="' + s.id + '">' +
        '<p class="chosen">你的選擇：<b>' + esc(opt) + "．" + esc(label) + "</b></p>" +
        '<h2 class="h2" id="qtitle" tabindex="-1">' + esc(f.title) + "</h2>" +
        '<p class="resp-text">' + esc(f.body) + "</p>" +
        '<section class="support-card" aria-label="' + esc(C.supportUI.resourceTag) + '">' +
        '<figure class="photo support">' + ill(res.illustration, "", 'width="736" height="480"') + "</figure>" +
        '<span class="tag pink">' + esc(C.supportUI.resourceTag) + "</span>" +
        '<h3 class="support-name">' + esc(f.resource) + "</h3>" +
        '<p class="support-body">' + esc(f.detail) + "</p>" +
        '<p class="support-note">' + esc(C.supportResources.disclaimer) + "</p></section>" +
        '<p class="pledge">' + esc(s.footer) + "</p>" +
        '<div class="actions">' + btn("continueFb", esc(s.continueLabel), "primary") + "</div></section>";
    },
    bridge: function () {
      const b = C.bridge;
      return '<section class="screen"><h1 class="h2 bridge-title" id="qtitle" tabindex="-1">' + esc(b.title) + "</h1>" +
        '<p class="lead">' + esc(b.body) + "</p>" +
        '<div class="collage" aria-hidden="false">' + ["A", "B", "C", "D"].map(function (k, i) {
          return '<figure class="polaroid r' + (i + 1) + '">' + ill("persona_" + k, "", 'width="730" height="480"') + "</figure>";
        }).join("") + "</div>" +
        '<div class="actions">' + btn("toMatch", esc(b.cta), "primary") + "</div></section>";
    },
    match: function () {
      const r = result(), p = C.personas[r.personaId], U = C.personaUI;
      return '<section class="screen"><span class="tag pink">' + esc(C.siteConfig.brandShort) + "</span>" +
        '<h1 class="h2" id="qtitle" tabindex="-1" style="font-size:clamp(26px,7.4vw,32px)">' + esc(U.resultTitle) + "</h1>" +
        '<p class="note" style="margin-bottom:12px">' + esc(U.resultSub) + "</p>" +
        '<button type="button" class="cover" data-action="play" aria-label="' + esc(U.playLabel) + '：' + esc(p.name) + '的故事（文字故事示意）">' +
        ill("persona_" + r.personaId, "", 'width="730" height="480"') +
        '<span class="live">' + esc(U.badge) + '</span><span class="cv-pill"><span class="play">' + ARROW_PLAY + "</span>" + esc(U.playLabel) + "</span></button>" +
        '<p class="cap">' + esc(U.coverNote) + esc(U.videoNote) + "</p>" +
        '<div class="p-card"><div class="p-name">' + esc(p.name) + "</div>" +
        '<div class="chips">' + p.tags.map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("") + "</div>" +
        '<div class="reason"><h3>' + esc(U.sections.similar) + "</h3><p>" + esc(r.reason) + "</p></div>" +
        '<p class="fiction"><span>※</span><span>' + esc(U.badge) + "・" + esc(U.fictionNote) + "</span></p></div>" +
        '<div class="actions">' + btn("play", esc(U.playLabel) + " →", "primary") + "</div></section>";
    },
    story: function () {
      const r = result(), p = C.personas[r.personaId], U = C.personaUI;
      const video = p.video && p.video.src ? '<video controls playsinline preload="metadata" poster="' + esc(p.video.poster || "") + '" src="' + esc(p.video.src) + '" class="story-video"></video>' : "";
      const secs = U.storyOrder.map(function (k) {
        if (k === "quote") return '<blockquote class="story-quote"><span class="tag pink">' + esc(U.sections[k]) + "</span><p>" + phrases("「" + p[k] + "」") + "</p></blockquote>";
        return '<section class="story-sec"><h3>' + esc(U.sections[k]) + "</h3><p>" + esc(p[k]) + "</p></section>";
      }).join("");
      return '<section class="screen"><div class="story-who"><div class="p-photo">' + ill("persona_" + r.personaId, "", 'width="730" height="480"') + '</div><div><span class="badge">' + esc(U.badge) + '</span><br><b id="qtitle" tabindex="-1">' + esc(p.name) + "的故事</b></div></div>" +
        video + secs +
        '<p class="fiction" style="margin-top:6px"><span>※</span><span>' + esc(U.fictionNote) + "。" + esc(U.videoNote) + "</span></p>" +
        '<div class="actions">' + btn("toCta", esc(U.storyNext), "primary") + "</div></section>";
    },
    cta: function () {
      const c = C.cta;
      return '<section class="screen"><div class="art small cta-art">' + ill("cta", "", 'width="900" height="792"') + "</div>" +
        '<h1 class="h1" id="qtitle" tabindex="-1" style="font-size:clamp(32px,9vw,40px)">' + esc(c.title[0]) + "<br><em>" + esc(c.title[1]) + "</em></h1>" +
        c.body.map(function (t) { return '<p class="lead">' + esc(t) + "</p>"; }).join("") +
        '<div class="notice" id="notice" role="status" hidden></div>' +
        '<div class="actions">' + btn("register", esc(c.primary), "primary") + '<p class="btn-note">' + esc(c.primaryNote) + "</p>" +
        '<div class="secondary-row">' + btn("restart", esc(c.secondary), "ghost") + btn("share", esc(c.share), "ghost") + "</div></div></section>";
    }
  };

  /* ---------------- render ---------------- */
  function html() {
    const sc = state.screen;
    if (sc in SC_SCREEN) return /fb$/.test(sc) ? screens.feedback(SC_SCREEN[sc]) : screens.scenario(SC_SCREEN[sc]);
    return screens[sc]();
  }
  function chrome() {
    const i = idx(), pct = Math.round(i / (ORDER.length - 1) * 100);
    $("#progressBar").style.width = pct + "%";
    $("#progress").setAttribute("aria-valuenow", pct);
    $("#backBtn").hidden = state.screen === "home";
    $("#footer").textContent = S.disclaimer;
    $("#brandText").textContent = S.gameTitle;
  }
  function render(dir) {
    main.innerHTML = html();
    const sec = main.firstElementChild;
    if (dir !== "init") sec.classList.add("enter");
    if (dir === "back") sec.classList.add("back-dir");
    chrome();
    $("#toast").classList.remove("show"); // 換頁時清除提示氣泡，避免殘留到下一頁
    window.scrollTo(0, 0);
    const h = main.querySelector("[tabindex='-1']");
    if (h) try { h.focus({ preventScroll: true }); } catch (e) {}
    onView(dir);
  }
  /* 選取時就地更新（不重播轉場、不捲動） */
  function rerender() {
    const y = window.scrollY, active = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.id : null;
    main.innerHTML = html();
    window.scrollTo(0, y);
    if (active) { const b = main.querySelector('[data-id="' + active + '"]'); if (b) b.focus({ preventScroll: true }); }
  }

  function onView(dir) {
    const sc = state.screen;
    if (sc in SC_SCREEN && !/fb$/.test(sc) && dir === "fwd") {
      T.track("scenario_viewed", { question_id: scenarioAt(SC_SCREEN[sc]).id });
    }
    if (/^s\dfb$/.test(sc)) {
      const sid = scenarioAt(SC_SCREEN[sc]).id, opt = state.conf[sid];
      once("support_" + sid, opt, function () { T.track("support_viewed", { question_id: sid, option_id: opt, support_type: C.scenarioFeedback[sid][opt].supportType }); });
    }
    if (sc === "match") {
      const r = result();
      once("match", r.personaId + JSON.stringify(answers()), function () { T.track("match_result_viewed", { matched_persona: r.personaId, education_background: state.bg, selected_concerns: state.concerns.join("|") }); });
    }
    if (sc === "story") {
      const r = result();
      once("story_started", r.personaId, function () { T.track("story_started", { matched_persona: r.personaId }); });
    }
    if (sc === "cta") {
      once("game_complete", state.runId, function () { T.track("game_complete", { matched_persona: result().personaId }); });
    }
    save();
  }

  /* ---------------- actions ---------------- */
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (res, rej) {
      const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? res() : rej(); } catch (e) { rej(e); } document.body.removeChild(ta);
    });
  }
  function restart(track) {
    if (track) T.track("game_restart", { matched_persona: state.screen === "home" ? undefined : safeMatch() });
    state = fresh(); loadedFromSession = false;
    try { sessionStorage.removeItem(KEY); sessionStorage.removeItem("tft_run_id"); } catch (e) {}
    T.markStart(null);
    closeDialog(); render("back");
  }
  function safeMatch() { try { return state.conf.scenario_3 ? result().personaId : undefined; } catch (e) { return undefined; } }

  const handlers = {
    start: function () {
      if (!state.startedAt) {
        state.startedAt = Date.now(); state.runId = "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        T.markStart(state.startedAt); save();
        T.track("game_start", {});
      }
      go("bg");
    },
    pick: function (el) {
      const id = el.dataset.id, sc = state.screen;
      if (sc === "bg") { state.bg = id; }
      else if (sc === "concern") {
        const q = Q.concerns, o = q.options.filter(function (x) { return x.id === id; })[0];
        const cur = state.concerns;
        if (o.exclusive) state.concerns = cur.indexOf(id) !== -1 ? [] : [id];
        else {
          const base = cur.filter(function (c) { return c !== "none"; });
          if (base.indexOf(id) !== -1) state.concerns = base.filter(function (c) { return c !== id; });
          else if (base.length >= q.max) { el.classList.add("shake"); toast("最多只能選 2 項，可以先取消其中一項喔"); setTimeout(function () { el.classList.remove("shake"); }, 400); return; }
          else state.concerns = base.concat(id);
        }
      } else if (sc in SC_SCREEN) { state.sel[scenarioAt(SC_SCREEN[sc]).id] = id; }
      save(); rerender();
    },
    confirmBg: function () {
      if (!state.bg) return;
      once("bg", state.bg, function () { T.track("background_selected", { question_id: Q.background.id, option_id: state.bg, education_background: state.bg }); });
      go("concern");
    },
    confirmConcern: function () {
      if (!state.concerns.length) return;
      once("concern", state.concerns, function () { T.track("concern_selected", { question_id: Q.concerns.id, selected_concerns: state.concerns.join("|"), education_background: state.bg }); });
      go("transition");
    },
    toS1: function () { go("s1"); },
    confirmScenario: function () {
      const i = SC_SCREEN[state.screen], s = scenarioAt(i), sel = state.sel[s.id];
      if (!sel) return;
      if (state.conf[s.id] !== sel) {
        state.conf[s.id] = sel;
        T.track("scenario_answered", { question_id: s.id, option_id: sel, support_type: C.scenarioFeedback[s.id][sel].supportType, education_background: state.bg });
      }
      go(ORDER[idx() + 1]);
    },
    continueFb: function () { go(ORDER[idx() + 1]); },
    toMatch: function () { go("match"); },
    play: function () { go("story"); },
    toCta: function () {
      // 僅代表「完成故事頁流程」（點擊前往下一步），不代表確認玩家讀完所有內容
      if (state.screen === "story") once("story_completed", result().personaId, function () { T.track("story_completed", { matched_persona: result().personaId }); });
      go("cta");
    },
    register: function () {
      T.track("registration_click", { matched_persona: result().personaId });
      const url = (S.registrationUrl || "").trim(), n = $("#notice");
      if (url) { window.open(url, "_blank", "noopener"); }
      else { n.textContent = C.cta.notConfigured; n.hidden = false; n.scrollIntoView({ behavior: "smooth", block: "center" }); }
    },
    restart: function () { restart(true); },
    share: function () {
      T.track("share_click", { matched_persona: result().personaId });
      const url = location.origin && location.origin !== "null" ? location.origin + location.pathname : location.href.split("#")[0].split("?")[0];
      const data = { title: S.shareTitle, text: S.shareText, url: url };
      if (navigator.share) {
        navigator.share(data).catch(function (e) { if (e && e.name === "AbortError") return; copyText(url).then(function () { toast(C.cta.copied); }, function () { toast(url); }); });
      } else copyText(url).then(function () { toast(C.cta.copied); }, function () { toast(url); });
    }
  };

  document.addEventListener("click", function (e) {
    const el = e.target.closest("[data-action]");
    if (!el || el.disabled) return;
    const fn = handlers[el.dataset.action]; if (fn) fn(el);
  });
  $("#backBtn").addEventListener("click", back);

  /* ---------------- resume dialog ---------------- */
  function closeDialog() { $("#overlayRoot").innerHTML = ""; }
  function showResume() {
    $("#overlayRoot").innerHTML = '<div class="overlay" role="presentation"><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dlgT">' +
      '<h2 id="dlgT">歡迎回來</h2><p>偵測到你上次還沒走完的旅程，要從上次的地方繼續，還是重新開始？</p>' +
      btn("resume", "繼續我的旅程", "primary") + btn("restartDlg", "重新開始", "ghost") + "</div></div>";
    const b = $("#overlayRoot .btn"); if (b) b.focus();
  }
  handlers.resume = function () { closeDialog(); };
  handlers.restartDlg = function () { restart(false); };
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && $("#overlayRoot").firstChild) closeDialog(); });

  /* ---------------- init ---------------- */
  load();
  render("init");
  if (loadedFromSession && state.screen !== "home") showResume();
})();
