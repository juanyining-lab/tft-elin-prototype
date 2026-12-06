/* 規則式學長姐配對（可解釋、無 AI API）。分數僅供內部使用，不顯示於前端。 */
(function (root) {
  "use strict";

  /**
   * answers: { background: 'edu'|'non_edu'|'cross'|null,
   *            concerns: ['ability', ...] (依選擇順序, 可為 ['none'] 或 []),
   *            scenarios: { scenario_1: 'A'|..., scenario_2: ..., scenario_3: ... } }
   * 回傳 { personaId, scores, reason }
   */
  function match(answers, cfg) {
    const R = cfg.matchingRules, P = cfg.personas, W = R.weights;
    const scores = {}; R.tieOrder.forEach(function (id) { scores[id] = 0; });
    const concerns = (answers.concerns || []).filter(function (c) { return c !== "none"; });

    const first = concerns[0] ? R.concernToPersona[concerns[0]] : null;
    if (first) scores[first] += W.concernFirst;
    const second = concerns[1] ? R.concernToPersona[concerns[1]] : null;
    if (second) scores[second] += W.concernSecond;

    if (answers.background) {
      R.tieOrder.forEach(function (id) {
        if (P[id].backgrounds.indexOf(answers.background) !== -1) scores[id] += W.background;
      });
    }
    const sc = answers.scenarios || {};
    Object.keys(R.scenarioToPersona).forEach(function (sid) {
      const pid = sc[sid] && R.scenarioToPersona[sid][sc[sid]];
      if (pid) scores[pid] += W.scenario;
    });

    const bgMatch = function (id) { return answers.background && P[id].backgrounds.indexOf(answers.background) !== -1 ? 1 : 0; };
    const ranked = R.tieOrder.slice().sort(function (a, b) {
      if (scores[b] !== scores[a]) return scores[b] - scores[a];
      const fa = a === first ? 1 : 0, fb = b === first ? 1 : 0;
      if (fb !== fa) return fb - fa;
      if (bgMatch(b) !== bgMatch(a)) return bgMatch(b) - bgMatch(a);
      return R.tieOrder.indexOf(a) - R.tieOrder.indexOf(b);
    });
    const personaId = ranked[0];
    return { personaId: personaId, scores: scores, reason: buildReason(personaId, answers, concerns, cfg) };
  }

  /* 配對原因：僅使用玩家「實際選擇」且與該人物相符的項目 */
  function buildReason(personaId, answers, concerns, cfg) {
    const R = cfg.matchingRules, P = cfg.personas[personaId];
    const shared = [];
    if (answers.background && P.backgrounds.indexOf(answers.background) !== -1) shared.push(R.reasons.background[answers.background]);
    if (concerns.indexOf(P.concern) !== -1) shared.push(R.reasons.concern[P.concern]);
    const sentences = [];
    if (shared.length) {
      sentences.push(shared.map(function (t, i) { return i === 0 ? t : t.replace(/^你們都/, "也"); }).join("，") + "。");
    }
    const sc = answers.scenarios || {}, echoes = [];
    Object.keys(R.scenarioToPersona).forEach(function (sid) {
      const opt = sc[sid];
      if (opt && R.scenarioToPersona[sid][opt] === personaId) echoes.push(R.reasons.scenario[sid][opt]);
    });
    if (echoes.length) sentences.push(echoes.slice(0, 2).join("；") + "。");
    if (!sentences.length) sentences.push(R.reasons.fallback + "。");
    return sentences.join("");
  }

  const api = { match: match };
  root.TFT_MATCH = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
