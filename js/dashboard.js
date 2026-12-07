/* Demo Dashboard：本機數據（localStorage 事件）與假設數據嚴格分開，不混用。 */
(function () {
  "use strict";
  const C = window.TFT_CONFIG, Q = C.questions;
  const $ = function (s) { return document.querySelector(s); };
  const esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  let mode = "demo"; // 預設顯示假設數據（方便面試展示）；網址加 #local 可切到本機數據

  /* ---- 假設數據（示意，非真實統計）----
   * 來源標示：「簡報 Content 2」= 提案簡報第 7 頁（圖片及數據皆為示意）：267 位參與者、72% / 51% / 37%。
   * 其餘（教育背景、情境、人物、完成與點擊次數）簡報未提供，本頁標為「補充假設」；
   * 職涯迷惘、無顧慮的比例簡報未提供，不填數字。 */
  const DEMO = {
    starts: 267, completes: 192, registrations: 58, answeredConcerns: 267,
    education: { edu: 24, non_edu: 58, cross: 18 }, // %
    concerns: { ability: 72, kids: 51, stress: 37, career: null, none: null }, // %（簡報 Content 2；複選，加總可超過 100%）
    scenarios: {
      scenario_1: { A: 34, B: 41, C: 25 },
      scenario_2: { A: 38, B: 27, C: 35 },
      scenario_3: { A: 29, B: 44, C: 27 }
    },
    personas: { A: 38, B: 24, C: 22, D: 16 }
  };

  /* ---- 本機數據：由事件彙整 ---- */
  function fromEvents(ev) {
    const last = {}; // 每個 run 取最後一次作答，避免返回修改而重複計算
    const runs = {};
    ev.forEach(function (e) {
      const r = e.run_id || "norun"; runs[r] = runs[r] || { bg: null, concerns: null, sc: {}, persona: null, complete: false, reg: false };
      const o = runs[r];
      if (e.event === "background_selected") o.bg = e.option_id;
      if (e.event === "concern_selected") o.concerns = (e.selected_concerns || "").split("|").filter(Boolean);
      if (e.event === "scenario_answered") o.sc[e.question_id] = e.option_id;
      if (e.event === "match_result_viewed") o.persona = e.matched_persona;
      if (e.event === "game_complete") o.complete = true;
      if (e.event === "registration_click") o.reg = true;
    });
    const startsRuns = new Set(ev.filter(function (e) { return e.event === "game_start"; }).map(function (e) { return e.run_id; }));
    // 只統計有 game_start 的遊玩，確保完成率不會超過 100%
    const list = Object.keys(runs).filter(function (k) { return startsRuns.has(k); }).map(function (k) { return runs[k]; });
    const n = function (f) { return list.filter(f).length; };
    const count = function (items) { const m = {}; items.forEach(function (i) { m[i] = (m[i] || 0) + 1; }); return m; };
    const pct = function (m, total) { const o = {}; Object.keys(m).forEach(function (k) { o[k] = total ? Math.round(m[k] / total * 100) : 0; }); return o; };
    const bgAns = list.filter(function (o) { return o.bg; }), coAns = list.filter(function (o) { return o.concerns; });
    const concernCounts = count([].concat.apply([], coAns.map(function (o) { return o.concerns; })));
    const sc = {};
    Object.keys(DEMO.scenarios).forEach(function (sid) {
      const ans = list.filter(function (o) { return o.sc[sid]; });
      sc[sid] = pct(count(ans.map(function (o) { return o.sc[sid]; })), ans.length); sc[sid]._n = ans.length;
    });
    const pAns = list.filter(function (o) { return o.persona; });
    return {
      starts: startsRuns.size, completes: n(function (o) { return o.complete; }), registrations: n(function (o) { return o.reg; }),
      education: pct(count(bgAns.map(function (o) { return o.bg; })), bgAns.length), _nBg: bgAns.length,
      concerns: pct(concernCounts, coAns.length), _nCo: coAns.length,
      scenarios: sc, personas: pct(count(pAns.map(function (o) { return o.persona; })), pAns.length), _nP: pAns.length
    };
  }

  function bars(items, data, suffix) {
    const vals = items.map(function (i) { return data[i.id] == null ? null : data[i.id]; });
    const max = Math.max.apply(null, vals.map(function (v) { return v || 0; }).concat([1]));
    return items.map(function (i, k) {
      if (vals[k] === null) return '<div class="bar"><span class="l">' + esc(i.label) + '</span><span class="track" aria-hidden="true"></span><span class="v" style="font-weight:600;color:var(--ink-soft);font-size:12px">未提供</span></div>';
      return '<div class="bar"><span class="l">' + esc(i.label) + '</span><span class="track" aria-hidden="true"><span class="fill" style="display:block;width:' + Math.round(vals[k] / (suffix === "scale" ? max : 100) * 100) + '%"></span></span><span class="v">' + vals[k] + "%</span></div>";
    }).join("");
  }
  function panel(title, note, body) { return '<section class="panel"><h2>' + esc(title) + "</h2>" + (note ? '<p class="note">' + esc(note) + "</p>" : "") + body + "</section>"; }

  function render() {
    $("#mLocal").setAttribute("aria-pressed", mode === "local");
    $("#mDemo").setAttribute("aria-pressed", mode === "demo");
    const ev = window.TFT_TRACK_EVENTS ? window.TFT_TRACK_EVENTS() : readEvents();
    const d = mode === "demo" ? DEMO : fromEvents(ev);
    const demo = mode === "demo";
    $("#banner").innerHTML = demo
      ? '<div class="banner demo">【假設數據・展示模式】以下數字為示意用的假設資料（267 位參與者等），並非真實統計，也不包含本機測試紀錄。</div>'
      : '<div class="banner local">【本機實際測試數據】僅代表「此瀏覽器」的測試紀錄（共 ' + ev.length + ' 筆事件），不是跨使用者的真實統計。</div>';
    const rate = d.starts ? Math.round(d.completes / d.starts * 100) : 0;
    const SRC = demo ? "｜來源：簡報 Content 2（示意）" : "";
    const ASM = demo ? "｜補充假設（簡報未提供）" : "";
    $("#cards").innerHTML = [["遊戲開始次數", d.starts], ["遊戲完成次數", d.completes], ["完成率", rate + "%"], ["註冊 CTA 點擊", d.registrations]]
      .map(function (c) { return '<div class="stat"><small>' + c[0] + "</small><b>" + c[1] + "</b></div>"; }).join("");
    const nBg = demo ? "分母：267 位參與者" + ASM : "分母：此瀏覽器完成背景題的遊玩次數 n = " + d._nBg;
    const nCo = demo ? "分母：267 位參與者" + SRC : "分母：此瀏覽器完成顧慮題的遊玩次數 n = " + d._nCo;
    let html = "";
    html += panel("玩家教育背景分布", nBg, bars(Q.background.options, d.education));
    html += panel("玩家最常選擇的顧慮", "複選題（最多 2 項），百分比加總可能超過 100%｜" + nCo + (demo ? "；「職涯迷惘」「目前沒有特別的顧慮」簡報未提供數字" : ""), bars(Q.concerns.options, d.concerns));
    Q.scenarios.forEach(function (s) {
      const n = demo ? "分母：267 位參與者" + ASM : "分母：此瀏覽器作答此題的遊玩次數 n = " + d.scenarios[s.id]._n;
      html += panel("各情境選項分布｜" + s.time, n, bars(s.options, d.scenarios[s.id]));
    });
    const pItems = Object.keys(C.personas).map(function (k) { return { id: k, label: C.personas[k].name + "（示意人物）" }; });
    html += panel("學長姐配對結果分布", demo ? "分母：192 位完成遊戲者" + ASM : "分母：此瀏覽器看到配對結果的遊玩次數 n = " + d._nP, bars(pItems, d.personas));
    html += '<p class="note" style="margin-top:14px">※ 「註冊 CTA 點擊次數」只代表有人點了前往 TFT 官網的按鈕，不等於實際完成註冊人數。</p>';
    $("#panels").innerHTML = html;
    $("#idea").innerHTML = demo
      ? "社群內容 2 示意標題：「72% 的人擔心自己沒有足夠的教學能力——原來，不只我這樣想！」（以上為假設數據示意）"
      : "當累積足夠的真實玩家資料後，可從最常見的顧慮與選擇，轉化為第二則社群內容的標題與圖表。";
    $("#tools").innerHTML = demo ? "" : '<button type="button" class="btn" id="clearBtn">清除本機測試數據</button><a class="btn" href="index.html">回到互動體驗</a>';
    const cb = $("#clearBtn");
    if (cb) cb.addEventListener("click", function () {
      if (confirm("確定要清除此瀏覽器內的本機測試事件嗎？（無法復原）")) { localStorage.removeItem(C.siteConfig.storageKeys.events); render(); }
    });
  }
  function readEvents() { try { return JSON.parse(localStorage.getItem(C.siteConfig.storageKeys.events)) || []; } catch (e) { return []; } }
  $("#mLocal").addEventListener("click", function () { mode = "local"; render(); });
  $("#mDemo").addEventListener("click", function () { mode = "demo"; render(); });
  if (location.hash === "#local") mode = "local";
  render();
})();
