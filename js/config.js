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

  /* ---------- illustrations：所有插畫路徑集中管理，替換圖片只需改這裡 ---------- */
  const illustrations = {
    home: { src: "assets/img/crossroad.png", alt: "手繪插畫：背著粉紅背包的年輕人，站在岔路口抬頭思考" },
    background: { src: "assets/img/trio.png", alt: "手繪插畫：三位不同背景的年輕人面帶笑容" },
    transition: { src: "assets/img/transition-classroom.webp", alt: "手繪插畫：背著桃紅色背包的年輕老師，站在教室門口望向教室" },
    scenario_1: { src: "assets/img/scenario-teaching.webp", alt: "手繪插畫：老師彎身觀察三位孩子各自不同的學習狀況" },
    scenario_2: { src: "assets/img/scenario-student.webp", alt: "手繪插畫：一位孩子在課堂上托腮望向窗外" },
    scenario_3: { src: "assets/img/scenario-wellbeing.webp", alt: "手繪插畫：夜晚仍在桌前備課、略顯疲憊的老師" },
    support_mentor: { src: "assets/img/support-mentor.webp", alt: "手繪插畫：年輕老師與資深老師共同檢視教材" },
    support_teaching: { src: "assets/img/support-teaching.webp", alt: "手繪插畫：三位老師共同討論教案" },
    support_peer: { src: "assets/img/support-peer.webp", alt: "手繪插畫：年輕夥伴輕鬆交流與陪伴" },
    support_wellbeing: { src: "assets/img/support-wellbeing.webp", alt: "手繪插畫：兩位成人進行支持性的談話" },
    persona_A: { src: "assets/img/persona-an.webp", alt: "小安學姐的手繪肖像（示意人物）" },
    persona_B: { src: "assets/img/persona-zhe.webp", alt: "阿哲學長的手繪肖像（示意人物）" },
    persona_C: { src: "assets/img/persona-qing.webp", alt: "小晴學姐的手繪肖像（示意人物）" },
    persona_D: { src: "assets/img/persona-yu.webp", alt: "阿宇學長的手繪肖像（示意人物）" },
    cta: { src: "assets/img/mentor-pair.png", alt: "手繪插畫：學姐帶著學妹，一起望向遠方" }
  };

  /* ---------- 首頁 ---------- */
  const home = {
    kicker: "TFT 互動體驗",
    title: ["如果你是老師，", "你會怎麼做？"],
    subtitle: "成為老師，是一段什麼樣的旅程？",
    body: [
      "想像一下，你即將走進教室，成為一名新手老師。",
      "面對教學與生活中的各種挑戰，你會做出什麼樣的選擇？",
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
      hint: "選出你最在意的 1–2 件事。",
      options: [
        { id: "ability", label: "擔心自己沒有足夠的教學能力" },
        { id: "kids", label: "不知道如何與孩子相處" },
        { id: "stress", label: "擔心工作壓力與生活負荷" },
        { id: "career", label: "不確定這是不是適合自己的職涯方向" },
        { id: "none", label: "目前沒有特別的顧慮", exclusive: true }
      ]
    },
    transition: {
      title: "你的第一堂課，即將開始。",
      body: "帶著期待，也帶著一點不確定，你走進了教室。",
      cta: "走進教室 →"
    },
    scenarios: [
      {
        id: "scenario_1",
        kind: "教學現場",
        time: "開學第一週",
        scene: "scenario_1",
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
        scene: "scenario_2",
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
        scene: "scenario_3",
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
    supervision: { label: "教學督導", illustration: "support_mentor" },
    strategy: { label: "教學策略", illustration: "support_teaching" },
    peer: { label: "同儕支持", illustration: "support_peer" },
    mindful: { label: "心靈成長", illustration: "support_wellbeing" },
    disclaimer: "支持資源名稱與服務內容為提案示意，正式上線前須由 TFT 確認。"
  };

  /* ---------- scenarioFeedback：scenarioId -> optionId（title=標題、body=對選擇的簡短回應、resource=支持資源名稱、detail=具體支持方式）---------- */
  const scenarioFeedback = {
    scenario_1: {
      A: { title: "讓教學更貼近孩子的需求。", body: "你選擇調整教學方式，讓不同學習進度的孩子都有機會跟上。", supportType: "supervision", resource: "教學督導與諮詢",
           detail: "你不必一個人重新設計整份教材。教學督導可以陪你檢視孩子的學習狀況、討論教材調整方向，讓你更有方向地準備下一堂課。" },
      B: { title: "先理解孩子，再找到適合的方法。", body: "你選擇先了解孩子遇到的困難，而不是急著改變教學進度。", supportType: "strategy", resource: "教學策略討論與專業學習",
           detail: "你可以與教學督導及夥伴討論如何觀察孩子的學習狀況，將這些觀察轉化為具體的教學調整。" },
      C: { title: "別人的經驗，也能成為你的起點。", body: "你選擇從其他老師的經驗中，尋找新的教學方向。", supportType: "peer", resource: "同儕支持與教學交流",
           detail: "當你不知道下一堂課該怎麼調整時，可以與夥伴分享遇到的困難、交流教材及教學經驗，再找到適合自己班級的方式。" }
    },
    scenario_2: {
      A: { title: "理解孩子，從傾聽開始。", body: "你選擇透過對話，了解孩子的感受與需求。", supportType: "supervision", resource: "教學督導與班級經營支持",
           detail: "如果你不知道該如何開啟對話，可以與教學督導討論孩子的狀況，一起探索適合的溝通及班級經營方式。" },
      B: { title: "換一種方式，讓孩子有機會參與。", body: "你選擇從課堂設計著手，創造更多參與的可能。", supportType: "strategy", resource: "教學策略交流",
           detail: "你可以與夥伴共同討論活動設計、交流不同教學方法，並根據孩子的反應持續調整。" },
      C: { title: "從不同角度，更完整地理解孩子。", body: "你選擇結合其他老師的觀察，了解孩子的處境。", supportType: "peer", resource: "同儕支持與教學諮詢",
           detail: "除了與校內老師交流，你也可以和 TFT 夥伴一起整理觀察、討論困難，探索接下來可以採取的行動。" }
    },
    scenario_3: {
      A: { title: "照顧自己，也是教學的一部分。", body: "你選擇重新整理工作與生活的節奏，辨識自己的負荷。", supportType: "peer", resource: "成員支持與經驗交流",
           detail: "當備課與生活讓你感到疲憊時，可以和夥伴交流時間安排、工作優先順序及調整經驗，探索適合自己的節奏。" },
      B: { title: "有人理解你的感受，也是一種支持。", body: "你選擇與有相似經歷的夥伴分享自己的困難。", supportType: "peer", resource: "同儕支持",
           detail: "透過與其他成員交流，你可以說出遇到的困難、聽見不同經驗，不必將所有壓力都留給自己。" },
      C: { title: "尋求支持，不代表你做得不夠好。", body: "你選擇主動照顧自己的心理狀態。", supportType: "mindful", resource: "心靈成長相關資源",
           detail: "透過適當的心理支持及成長資源，你可以有機會整理自己的情緒、理解壓力來源，探索照顧自己的方式。" }
    }
  };

  /* ---------- 支持卡文案 ---------- */
  const supportUI = {
    resourceTag: "TFT 支持資源（示意）",
    howLabel: "你可以這樣被支持"
  };

  /* ---------- 轉場（配對前） ---------- */
  const bridge = {
    title: "曾經，也有人和你有一樣的疑問。",
    body: "在你之前，有人帶著相似的背景與顧慮，踏出了第一步。",
    cta: "遇見我的學長姐 →"
  };

  /* ---------- personas（虛構人物；video 欄位預留未來替換為真實訪談影片） ---------- */
  const personas = {
    A: {
      id: "A", name: "小安學姐", portrait: "persona_A",
      tags: ["非教育科系出身", "沒有正式教學經驗", "擔心教學能力"],
      backgrounds: ["non_edu"], concern: "ability",
      worry: "我大學念的不是教育相關科系。決定申請之前，我一直在想，沒有學過怎麼教書的我，真的有能力站在教室裡嗎？",
      support: "進入教學現場後，我才發現，知道自己遇到什麼問題，也是學習的一部分。透過與教學督導討論教材、觀察孩子的學習狀況，我開始逐步建立自己的教學方法。",
      quote: "不用等到什麼都會，才開始學習。",
      video: { src: null, poster: null, note: "正式版本預計置入真實訪談影片" }
    },
    B: {
      id: "B", name: "阿哲學長", portrait: "persona_B",
      tags: ["教育相關背景", "擔心班級經營", "不確定如何與孩子相處"],
      backgrounds: ["edu"], concern: "kids",
      worry: "雖然曾經接觸教育相關知識，但真正想到要面對一整個班級的孩子時，我還是很沒有信心。",
      support: "在與教學夥伴的討論中，我慢慢理解，孩子的行為背後可能有許多不同的原因。我開始練習從更多角度理解孩子，而不是急著找到一個標準答案。",
      quote: "你不需要一開始就知道怎麼做，但可以一直保有理解孩子的好奇心。",
      video: { src: null, poster: null, note: "正式版本預計置入真實訪談影片" }
    },
    C: {
      id: "C", name: "小晴學姐", portrait: "persona_C",
      tags: ["跨領域背景", "擔心工作壓力", "在意生活平衡"],
      backgrounds: ["cross"], concern: "stress",
      worry: "我很認同教育平權的理念，但也擔心自己無法負荷教學工作的壓力。我不確定熱情能不能支持我走完兩年。",
      support: "遇到困難的時候，我開始練習向夥伴分享自己的狀態，也學著辨識自己的負荷。對我而言，成長不只是成為更好的老師，也包含學會照顧自己。",
      quote: "照顧好自己，和照顧孩子一樣重要。",
      video: { src: null, poster: null, note: "正式版本預計置入真實訪談影片" }
    },
    D: {
      id: "D", name: "阿宇學長", portrait: "persona_D",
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
    coverNote: "目前為文字故事示意，並非實際訪談影片。",
    storyOrder: ["worry", "support", "quote"],
    storyNext: "前往最後一步 →"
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
      "你不需要現在就決定自己的未來。",
      "如果這段旅程讓你對 TFT 多了一點好奇，不妨給自己一個機會，更進一步認識這個計畫。"
    ],
    primary: "踏出第一步，認識 TFT →",
    primaryNote: "前往 TFT 計畫網站註冊",
    secondary: "重新體驗",
    share: "分享這個互動體驗",
    notConfigured: "註冊網址尚未設定（待 TFT 確認官方網址後，於 js/config.js 的 siteConfig.registrationUrl 填入）。",
    copied: "已複製網址，歡迎分享給朋友。"
  };

  const api = { siteConfig, illustrations, home, questions, supportResources, supportUI, scenarioFeedback, bridge, personas, personaUI, matchingRules, cta };
  root.TFT_CONFIG = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
