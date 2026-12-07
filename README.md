# 如果你是老師，你會怎麼做？｜TFT 互動體驗 MVP

> 行銷提案展示 Prototype，**非 TFT 官方網站**。所有人物、故事、支持資源名稱與數據皆為示意，正式上線前須由 TFT 確認。

原生 HTML / CSS / JavaScript，無框架、無後端、無外部依賴、無第三方請求。

## 本機啟動

```bash
cd tft-game-prototype
python3 -m http.server 8765
# 遊戲：      http://127.0.0.1:8765/index.html
# Dashboard： http://127.0.0.1:8765/dashboard.html   （預設為假設數據・展示模式；網址加 #local 可看本機實際測試數據）
```

也可用 `npx serve .`。直接雙擊 `index.html` 以 `file://` 開啟通常也能玩，但建議用本機伺服器。

## 檔案結構

```
index.html          遊戲入口
dashboard.html      Demo Dashboard（獨立路徑，不在玩家流程中）
css/style.css       樣式（色彩變數在 :root）
js/config.js        ★ 所有內容：questions / scenarioFeedback / supportResources / personas / matchingRules / siteConfig
js/match.js         規則式配對（可解釋、無 AI）
js/tracker.js       統一事件追蹤函式 TFT_TRACK.track()
js/app.js           流程與畫面（一般不需修改）
js/dashboard.js     Dashboard
assets/img/         使用者提供的插畫（v1 PNG 4 張＋v2 新增 12 張 WebP，詳見下方「插畫對照表」）
assets/svg/         favicon（v1 的原創 SVG 插畫已被 v2 手繪插畫取代並移除）
tests/              match.test.js（配對單元測試）、frame.html（固定寬度手機測試框）
screenshots/        v1 主要畫面截圖
screenshots-v2/     v2 畫面截圖（21 張）＋ TFT-遊戲v2畫面截圖.pdf
```

## 修改題目與文案

全部在 `js/config.js`，不需動 UI 程式。
- 題目／選項：`questions`；回饋：`scenarioFeedback[情境id][選項id]`
- 支持類型插畫：`supportResources`；人物：`personas`（新增人物需同步調整 `matchingRules`）
- 首頁 / 結果頁 / CTA 文案：`home`、`personaUI`、`cta`

## 配對規則

在 `matchingRules`：第一顧慮 +10、第二顧慮 +7、相同背景 +3、相關情境選擇各 +1；同分依「第一顧慮 → 背景相似 → A-D 順序」。分數與相似度不顯示於前端。配對原因由玩家**實際選擇**組合生成（`js/match.js`）。執行單元測試：`node tests/match.test.js`。

## 插畫對照表（v2）

全部集中在 `js/config.js` → `illustrations`，同檔名覆蓋或改路徑即可替換。

| 檔名 | 使用位置 |
|---|---|
| `crossroad.png` | 首頁 |
| `trio.png` | 背景題 |
| `transition-classroom.webp` | 走進教室轉場 |
| `scenario-teaching.webp` | 情境 1 開學第一週 |
| `scenario-student.webp` | 情境 2 開學一個月後 |
| `scenario-wellbeing.webp` | 情境 3 第三個月 |
| `support-mentor.webp` | 支持回饋：教學督導與諮詢 |
| `support-teaching.webp` | 支持回饋：教學策略討論與專業學習 |
| `support-peer.webp` | 支持回饋：同儕支持與教學交流 |
| `support-wellbeing.webp` | 支持回饋：心靈成長相關資源 |
| `persona-an / zhe / qing / yu.webp` | 配對結果封面與頭像、故事頁頭像、學長姐拼貼轉場 |
| `mentor-pair.png` | 最終 CTA |

`phone-girl.png` 為 v1 素材，目前未使用（保留未刪）。

## 人物與插畫替換

- 人物肖像：把 `personas.X.portrait`（對應 `illustrations.persona_X`）指到新圖。
- 真實訪談影片：填入 `personas.X.video.src`（與 `poster`），故事頁會自動顯示 `<video>`。
- 插畫皆集中在 `assets/`，同檔名覆蓋即可。

## 註冊網址

`js/config.js` → `siteConfig.registrationUrl`。目前已設為你提供的 `https://www.teach4taiwan.org/recruitment/`，點擊後以新分頁開啟。若清空，點擊時會顯示「待設定」提示。

## 事件追蹤與 GA4 串接

`TFT_TRACK.track(name, params)` 目前只把匿名事件存在本機 `localStorage`（鍵 `tft_game_events_v1`，上限 3000 筆），不傳送任何第三方。事件：`game_start`、`background_selected`、`concern_selected`、`scenario_viewed`、`scenario_answered`、`support_viewed`、`match_result_viewed`、`story_started`、`story_completed`、`game_complete`、`registration_click`、`share_click`、`game_restart`。UTM 會保留在 session 中並以 `source_content`（`utm_content`）附於每個事件。不蒐集姓名、Email、電話等個資。

串接 GA4：
1. 在 `index.html` 的 `</head>` 前加入官方 gtag 片段（含 Measurement ID）。
2. `siteConfig.ga4.enabled = true`。tracker 會自動呼叫 `gtag('event', name, params)`。
3. 注意隱私政策／Cookie 同意（正式上線前需 TFT 確認）。

## 免費靜態部署（需你自行操作；本專案未公開部署）

- **GitHub Pages**：推到 repo → Settings → Pages → 選分支與根目錄。
- **Netlify**：把 `tft-game-prototype` 資料夾拖曳到 app.netlify.com/drop。
- **Vercel**：`npx vercel`（Framework: Other，無需 build）。
- 全為相對路徑，子路徑部署可直接運作。

## 狀態與儲存

- 遊戲進度：`sessionStorage`（`tft_game_session_v1`）。重新整理時會詢問「繼續／重新開始」。
- 本機事件：`localStorage`；Dashboard 內可清除。
