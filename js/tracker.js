/* 統一事件追蹤函式。預設只把匿名示意事件存在本機 localStorage，不傳送至任何第三方。
 * 之後串接 GA4：在 config.js 將 siteConfig.ga4.enabled 設為 true 並依 README 載入 gtag。 */
(function (root) {
  "use strict";
  const cfg = root.TFT_CONFIG.siteConfig;
  const KEY = cfg.storageKeys.events;
  const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  const MAX = 3000;
  let startedAt = null;

  function safeParse(s, d) { try { return JSON.parse(s) || d; } catch (e) { return d; } }

  // 保留 UTM（存在 sessionStorage，之後每個事件都帶 source_content）
  function captureUtm() {
    try {
      const q = new URLSearchParams(root.location.search);
      const cur = safeParse(root.sessionStorage.getItem("tft_utm"), {});
      let changed = false;
      UTM_KEYS.forEach(function (k) { if (q.get(k)) { cur[k] = q.get(k); changed = true; } });
      if (changed) root.sessionStorage.setItem("tft_utm", JSON.stringify(cur));
      return cur;
    } catch (e) { return {}; }
  }
  const utm = captureUtm();

  function track(name, params) {
    params = params || {};
    const run = (function () { try { return root.sessionStorage.getItem("tft_run_id") || ""; } catch (e) { return ""; } })();
    const evt = Object.assign({
      event: name,
      ts: Date.now(),
      run_id: run,
      elapsed_time: startedAt ? Math.round((Date.now() - startedAt) / 1000) : 0,
      source_content: utm.utm_content || utm.utm_source || "direct"
    }, params);
    try {
      const list = safeParse(root.localStorage.getItem(KEY), []);
      list.push(evt);
      root.localStorage.setItem(KEY, JSON.stringify(list.slice(-MAX)));
    } catch (e) { /* storage 不可用時略過，不影響遊戲 */ }
    if (root.console && console.debug) console.debug("[TFT event]", name, evt);
    if (cfg.ga4.enabled && typeof root.gtag === "function") {
      root.gtag("event", name, Object.assign({}, params, { elapsed_time: evt.elapsed_time, source_content: evt.source_content }));
    }
    return evt;
  }

  root.TFT_TRACK = {
    track: track,
    utm: utm,
    markStart: function (t) { startedAt = t || Date.now(); },
    getEvents: function () { try { return safeParse(root.localStorage.getItem(KEY), []); } catch (e) { return []; } },
    clear: function () { try { root.localStorage.removeItem(KEY); } catch (e) {} }
  };
})(window);
