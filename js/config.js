/* =====================================================================
 * 遊戲內容設定檔 — 所有題目、文案、人物、配對規則、網站設定都在這裡。
 * 修改內容不需要動 app.js / UI 程式。
 * 注意：所有人物、故事、支持資源名稱皆為提案示意，正式上線前須由 TFT 確認。
 * ===================================================================== */
(function (root) {
  "use strict";

  /* ---------- siteConfig ---------- */
  const siteConfig = {
    gameTitle: "如果你是老師，你會怎麼做？",
    brandShort: "TFT 互動體驗",
    // 正式註冊網址（由使用者提供）。留空時會顯示「待設定」提示。
    registrationUrl: "https://www.teach4taiwan.org/recruitment/",
    registrationLabel: "前往 TFT 計畫網站註冊",
    shareTitle: "如果你是老師，你會怎麼做？｜TFT 互動體驗（提案示意）",
    shareText: "給自己 3 分鐘，探索成為老師的另一種可能。成為老師，不是一個人的事。",
    disclaimer: "本網站為行銷提案之互動體驗示意，非 TFT 官方網站。",
    ga4: { enabled: false, measurementId: "" }, // 之後串接 GA4 時改為 true 並填入 ID（見 README）
    storageKeys: { session: "tft_game_session_v1", events: "tft_game_events_v1" }
  };

  /* ---------- 首頁 ---------- */
  const home = {
    kicker: "TFT 互動體驗",
    title: ["如果你是老師，", "你會怎麼做？"],
    subtitle: "成為老師，是一段什麼樣的旅程？",
    body: [
      "想像一下，你即將走進一間教室，成為一名新手老師。",
      "面對孩子們不同的學習需求、陌生的教學現場，以及生活中的種種挑戰，你會做出什麼樣的選擇？",
      "給自己 3 分鐘，探索另一種可能。"
    ],
    cta: "開始我的旅程 →",
    meta: "3 分鐘・免下載・免登入"
  };

  /* ---------- questions ---------- */
  const questions = {
    background: {
      id: "education_background",
      label: "先認識一下你！",
      title: "你的學習背景是？",
      note: "每個人的起點都不一樣，這裡沒有標準答案。",
      type: "single",
      options: [
        { id: "edu", label: "教育相關科系" },
        { id: "non_edu", label: "非教育相關科系" },
        { id: "cross", label: "跨領域或其他背景" }
      ]
    },
    concerns: {
      id: "primary_concerns",
      label: "出發之前，你在想什麼？",
      title: "如果要成為一名老師，你會有哪些顧慮？",
      note: "帶著疑問出發，也是很自然的事。",
      type: "multi",
      max: 2,
      hint: "最多可選 2 項；先選的會優先參考。",
      options: [
        { id: "ability", label: "擔心自己沒有足夠的教學能力" },
        { id: "kids", label: "不知道如何與孩子相處" },
        { id: "stress", label: "擔心工作壓力與生活負荷" },
        { id: "career", label: "不確定這是不是適合自己的職涯方向" },
        { id: "none", label: "目前沒有特別的顧慮", exclusive: true }
      ]
    },
    transition: {
      title: "準備好了嗎？",
      body: "接下來，你將成為一名初入教學現場的老師。",
      cta: "走進教室 →"
    },
    scenarios: [
      {
        id: "scenario_1",
        kind: "教學現場",
        time: "開學第一週",
        scene: "assets/svg/scene-1.svg",
        description: [
          "你精心準備了一堂課，卻發現孩子們有著截然不同的學習需求。",
          "有些孩子已經能夠獨立完成練習，有些孩子卻還跟不上課程進度。",
          "面對這樣的情況，你會怎麼做？"
        ],
        options: [
          { id: "A", label: "重新調整教材與教學方式" },
          { id: "B", label: "先了解孩子跟不上進度的原因" },
          { id: "C", label: "向其他老師請教他們的做法" }
        ],
        footer: "成為老師，不代表你必須獨自找到所有答案。",
        continueLabel: "繼續旅程 →"
      },
      {
        id: "scenario_2",
        kind: "教學現場",
        time: "開學一個月後",
        scene: "assets/svg/scene-2.svg",
        description: [
          "班上一位孩子最近經常在課堂上分心，也不太願意參與活動。",
          "你嘗試提醒他幾次，情況卻沒有明顯改變。",
          "接下來，你會怎麼做？"
        ],
        options: [
          { id: "A", label: "找個機會，和孩子單獨聊聊" },
          { id: "B", label: "調整課堂活動，嘗試不同的參與方式" },
          { id: "C", label: "與熟悉孩子的老師討論他的狀況" }
        ],
        footer: "理解孩子是一段持續學習的過程，而你不需要獨自走完這段路。",
        continueLabel: "繼續旅程 →"
      },
      {
        id: "scenario_3",
        kind: "照顧自己",
        time: "成為老師的第三個月",
        scene: "assets/svg/scene-3.svg",
        description: [
          "這段時間，你努力備課、處理班級事務，也逐漸適應新的生活環境。",
          "但最近的你開始感到疲憊，有時甚至懷疑自己是不是做得不夠好。",
          "這時候，你會怎麼做？"
        ],
        options: [
          { id: "A", label: "重新安排工作與休息時間" },
          { id: "B", label: "找同樣在教學現場的夥伴聊聊" },
          { id: "C", label: "尋求專業協助，整理自己的情緒與壓力" }
        ],
        footer: "陪伴孩子成長的同時，也別忘了照顧自己。",
        continueLabel: "看看旅程的下一步 →"
      }
    ]
  };

  /* ---------- supportResources（支持類型：插畫與標籤；名稱／內容為提案示意） ---------- */
  const supportResources = {
    supervision: { label: "教學督導", illustration: "assets/svg/support-supervision.svg", alt: "兩位老師共同討論教材" },
    strategy: { label: "教學策略", illustration: "assets/svg/support-strategy.svg", alt: "筆記本、教材與教學討論" },
    peer: { label: "同儕支持", illustration: "assets/svg/support-peer.svg", alt: "幾位夥伴坐在一起交流" },
    mindful: { label: "心靈成長", illustration: "assets/svg/support-mindful.svg", alt: "溫暖的談話空間與陪伴意象" },
    disclaimer: "支持資源名稱與服務內容為提案示意，正式上線前須由 TFT 確認。"
  };

  /* ---------- scenarioFeedback：scenarioId -> optionId ---------- */
  const scenarioFeedback = {
    scenario_1: {
      A: {
        title: "讓教學方法更貼近孩子的需求。",
        body: "你選擇從調整教學方式開始。面對不同學習程度的孩子，嘗試設計不同難度的教材，可能是值得探索的方向。",
        supportType: "supervision",
        resource: "教學督導與諮詢",
        detail: "你可以與教學督導討論課程設計、孩子的學習狀況，以及如何調整教學策略，不必獨自摸索每一種方法。"
      },
      B: {
        title: "先理解孩子，再找到適合的方法。",
        body: "你選擇先理解孩子的學習需求。孩子跟不上進度，可能有不同的原因，了解這些差異有助於你找到更合適的教學方式。",
        supportType: "strategy",
        resource: "教學策略討論與專業學習",
        detail: "透過教學督導及專業學習資源，你可以和夥伴一起討論如何觀察孩子的學習狀況，並將觀察轉化為教學調整。"
      },
      C: {
        title: "別人的經驗，也能成為你的起點。",
        body: "你選擇向其他老師學習。不同老師累積的經驗，可以提供你更多理解問題與嘗試新方法的角度。",
        supportType: "peer",
        resource: "同儕支持與教學交流",
        detail: "透過與其他 TFT 成員及教學夥伴的交流，你可以分享自己的困難、參考不同做法，再找到適合自己班級的教學方式。"
      }
    },
    scenario_2: {
      A: {
        title: "理解孩子，可能需要從傾聽開始。",
        body: "你選擇創造一個與孩子對話的機會。透過傾聽，你或許能更了解孩子的感受，以及他在學習過程中遇到的困難。",
        supportType: "supervision",
        resource: "教學督導與班級經營支持",
        detail: "你可以透過專業討論，探索如何與孩子建立信任、理解行為背後的需求，以及適合的溝通方式。"
      },
      B: {
        title: "換一種方式，讓孩子有機會參與。",
        body: "你選擇從課堂設計著手。不同的活動形式，可能為孩子創造更多參與及表達自己的機會。",
        supportType: "strategy",
        resource: "教學策略交流",
        detail: "你可以與教學督導及同儕討論不同的活動設計，並透過觀察與反思，逐步找到適合班級的方式。"
      },
      C: {
        title: "從不同角度，拼湊更完整的理解。",
        body: "你選擇與熟悉孩子的老師交流。透過不同教育工作者的觀察，你可能更全面地理解孩子的需求。",
        supportType: "peer",
        resource: "同儕支持與教學諮詢",
        detail: "當你遇到難以獨自理解的情況時，可以透過與校內老師及 TFT 夥伴的討論，整理自己的觀察，探索後續的行動。"
      }
    },
    scenario_3: {
      A: {
        title: "照顧自己，也是教學旅程的一部分。",
        body: "你選擇重新整理工作與生活的節奏。辨識自己的負荷、調整優先順序，是一項需要持續練習的能力。",
        supportType: "peer",
        resource: "成員支持與經驗交流",
        detail: "你可以和夥伴交流時間安排及工作負荷的經驗，探索更適合自己的生活與工作節奏。"
      },
      B: {
        title: "有人理解你的感受，也是一種支持。",
        body: "你選擇與夥伴分享自己的困難。當彼此有相似的經歷時，交流可以幫助你重新理解自己的處境。",
        supportType: "peer",
        resource: "同儕支持",
        detail: "透過成員之間的交流與陪伴，你可以分享困難、聽見不同經驗，也不必將所有壓力留給自己。"
      },
      C: {
        title: "尋求支持，不代表你做得不夠好。",
        body: "你選擇主動照顧自己的心理狀態。當工作與生活的壓力逐漸累積，尋求適當的專業協助是一種合理的選擇。",
        supportType: "mindful",
        resource: "心靈成長相關資源",
        detail: "透過適當的心理支持及成長資源，你可以有機會整理自己的情緒、理解壓力來源，並探索照顧自己的方式。"
      }
    }
  };

  /* ---------- 支持卡互動文案 ---------- */
  const supportUI = {
    resourceTag: "TFT 支持資源（示意）",
    expandBtn: "看看這項資源如何幫助我",
    collapsedHint: "點開看看，這項資源可以怎麼陪你"
  };

  /* ---------- 轉場（配對前） ---------- */
  const bridge = {
    lines: [
      "每個人的選擇都不一樣。",
      "但在你之前，也有人帶著相似的疑問出發。",
      "讓我們一起遇見一位曾經和你站在相似起點的學長姐。"
    ],
    cta: "遇見我的學長姐 →"
  };

  /* ---------- personas（虛構人物；video 欄位預留未來替換為真實訪談影片） ---------- */
  const personas = {
    A: {
      id: "A", name: "小安學姐", portrait: "assets/svg/persona-a.svg",
      tags: ["非教育科系出身", "沒有正式教學經驗", "擔心教學能力"],
      backgrounds: ["non_edu"], concern: "ability",
      worry: "我大學念的不是教育相關科系。決定申請之前，我一直在想，沒有學過怎麼教書的我，真的有能力站在教室裡嗎？",
      support: "進入教學現場後，我才發現，知道自己遇到什麼問題，也是學習的一部分。透過與教學督導討論教材、觀察孩子的學習狀況，我開始逐步建立自己的教學方法。",
      quote: "不用等到什麼都會，才開始學習。",
      video: { src: null, poster: null, note: "正式版本預計置入真實訪談影片" }
    },
    B: {
      id: "B", name: "阿哲學長", portrait: "assets/svg/persona-b.svg",
      tags: ["教育相關背景", "擔心班級經營", "不確定如何與孩子相處"],
      backgrounds: ["edu"], concern: "kids",
      worry: "雖然曾經接觸教育相關知識，但真正想到要面對一整個班級的孩子時，我還是很沒有信心。",
      support: "在與教學夥伴的討論中，我慢慢理解，孩子的行為背後可能有許多不同的原因。我開始練習從更多角度理解孩子，而不是急著找到一個標準答案。",
      quote: "你不需要一開始就知道怎麼做，但可以一直保有理解孩子的好奇心。",
      video: { src: null, poster: null, note: "正式版本預計置入真實訪談影片" }
    },
    C: {
      id: "C", name: "小晴學姐", portrait: "assets/svg/persona-c.svg",
      tags: ["跨領域背景", "擔心工作壓力", "在意生活平衡"],
      backgrounds: ["cross"], concern: "stress",
      worry: "我很認同教育平權的理念，但也擔心自己無法負荷教學工作的壓力。我不確定熱情能不能支持我走完兩年。",
      support: "遇到困難的時候，我開始練習向夥伴分享自己的狀態，也學著辨識自己的負荷。對我而言，成長不只是成為更好的老師，也包含學會照顧自己。",
      quote: "照顧好自己，和照顧孩子一樣重要。",
      video: { src: null, poster: null, note: "正式版本預計置入真實訪談影片" }
    },
    D: {
      id: "D", name: "阿宇學長", portrait: "assets/svg/persona-d.svg",
      tags: ["非教育科系出身", "對未來職涯迷惘", "探索不同可能"],
      backgrounds: ["non_edu"], concern: "career",
      worry: "畢業的時候，我其實不知道自己想做什麼。我對教育議題有興趣，卻不確定這是不是我真正想走的方向。",
      support: "在教學現場與夥伴共同學習的過程中，我有機會重新理解自己的價值觀、能力與在意的事情。這些經驗也讓我更具體地思考未來的方向。",
      quote: "不一定要先知道終點，才有資格踏出第一步。",
      video: { src: null, poster: null, note: "正式版本預計置入真實訪談影片" }
    }
  };

  const personaUI = {
    badge: "示意人物",
    fictionNote: "虛構故事，非真實成員見證",
    videoNote: "正式版本預計置入 TFT 成員真實訪談影片，本次以虛構文字故事示意。",
    resultTitle: "遇見你的 TFT 學長姐！",
    resultSub: "根據你的背景、顧慮與選擇，我們為你找到一位具有相似經歷的學長姐。",
    sections: { similar: "你們相似的地方", worry: "當初的顧慮", support: "曾經獲得的支持", quote: "想對你說的話" },
    playLabel: "聽聽學長姐怎麼說",
    storyCards: ["worry", "support", "quote"]
  };

  /* ---------- matchingRules（規則式、可解釋；分數不顯示於前端） ---------- */
  const matchingRules = {
    weights: { concernFirst: 10, concernSecond: 7, background: 3, scenario: 1 },
    concernToPersona: { ability: "A", kids: "B", stress: "C", career: "D" },
    // 情境選擇 -> 人物（每個相關選擇 +1）
    scenarioToPersona: {
      scenario_1: { A: "A", B: "A", C: "B" },
      scenario_2: { A: "B", B: "B", C: "B" },
      scenario_3: { A: "C", B: "C", C: "C" }
    },
    tieOrder: ["A", "B", "C", "D"],
    // 配對原因文字片段（依玩家實際選擇組合，不宣稱未選過的背景）
    reasons: {
      background: {
        edu: "你們都有教育相關的學習背景",
        non_edu: "你們都不是教育相關科系出身",
        cross: "你們都有跨領域的背景"
      },
      concern: {
        ability: "你們都曾擔心自己沒有足夠的教學能力",
        kids: "你們都曾不確定該如何與孩子相處",
        stress: "你們都曾擔心工作壓力與生活負荷",
        career: "你們都曾不確定這是不是適合自己的職涯方向"
      },
      scenario: {
        scenario_1: { A: "面對學習程度不同的孩子，你也選擇從調整教學方式開始", B: "面對學習程度不同的孩子，你也想先理解孩子的狀況", C: "面對教學上的難題，你也願意先向其他老師請教" },
        scenario_2: { A: "你也想用傾聽來理解孩子", B: "你也想從課堂設計去支持孩子參與", C: "你也想透過不同老師的觀察理解孩子" },
        scenario_3: { A: "在疲憊的時候，你也想先整理工作與休息的節奏", B: "在疲憊的時候，你也想找夥伴聊聊", C: "在疲憊的時候，你也願意尋求專業協助照顧自己" }
      },
      fallback: "你在情境中的選擇，和這位學長姐在教學現場的思考方式有相近之處"
    }
  };

  /* ---------- 最終 CTA ---------- */
  const cta = {
    title: ["成為老師，", "不是一個人的事。"],
    body: [
      "你不需要現在就決定自己的未來，也不需要準備好所有問題的答案。",
      "如果這段旅程讓你對 TFT 多了一點好奇，不妨給自己一個機會，更進一步認識這個計畫。"
    ],
    primary: "踏出我的第一步 →",
    primaryNote: "前往 TFT 計畫網站註冊",
    secondary: "重新體驗",
    share: "分享這個互動體驗",
    notConfigured: "註冊網址尚未設定（待 TFT 確認官方網址後，於 js/config.js 的 siteConfig.registrationUrl 填入）。",
    copied: "已複製網址，歡迎分享給朋友。"
  };

  const api = { siteConfig, home, questions, supportResources, supportUI, scenarioFeedback, bridge, personas, personaUI, matchingRules, cta };
  root.TFT_CONFIG = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
