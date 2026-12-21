---
description: "鹿家職場宇宙角色介紹與商品展示靜態網站之相依排序實作任務清單"
---

# 任務清單：鹿家職場宇宙角色介紹與商品展示靜態網站

**輸入**：來自 `/specs/001-character-showcase-site/` 的設計文件

**前置文件**：`plan.md`（必備）、`spec.md`（必備）、`research.md`、`data-model.md`、`contracts/site-data-contract.md`、`quickstart.md`

**驗證與測試**：本功能規格未要求導入自動化測試框架，但依專案憲章「原則 V」，每個使用者故事皆包含 **PC 桌面版（1280px+）**與 **Mobile 行動版（375px）**之獨立視覺與互動驗證任務。

**組織方式**：任務依使用者故事優先級（P1 → P4）分組，確保每個故事皆能獨立實作、獨立驗證與漸進交付。

> **憲章規範**：本專案全程採純靜態網站架構、完整支援 PC／Mobile RWD，且所有程式碼文案、圖片替代說明與專案文件必須使用**繁體中文（zh-TW）**。

## 格式說明：`[ID] [P?] [Story] 任務描述`

- **[P]**：可平行執行（操作不同檔案、無未完成前置相依）
- **[Story]**：對應的使用者故事標籤（`US1`、`US2`、`US3`、`US4`）
- 每項任務描述皆包含明確的目標檔案路徑

## 路徑慣例

- **純靜態網站根目錄**：`index.html`、`css/`、`js/`、`images/`、`images/web/`、`scripts/`、`README.md`

---

## Phase 1：專案初始化（共用基礎設施）

**目的**：建立靜態網站目錄結構、產出最佳化網頁圖檔並建立語意化 HTML5 骨架

- [X] T001 依 `plan.md` 建立專案靜態目錄結構（`css/`、`js/`、`scripts/`、`images/web/`）
- [X] T002 建立離線圖片最佳化腳本 `scripts/optimize-images.py`，使用 Python Pillow 產出 `banner.webp`、`deer.webp`、`goat.webp`、`duck.webp`，以及三張 `line_*.png` 的聚焦卡片縮圖（`line_*_card.webp`）與去空白側欄完整長圖（`line_*_full.webp`），並保持 `images/` 原圖不動
- [X] T003 執行 `scripts/optimize-images.py` 產生全部最佳化 WebP 圖檔至 `images/web/` 並驗證輸出解析度與檔案大小（總傳輸量 < 1MB）
- [X] T004 [P] 建立 `index.html` 語意化 HTML5 基礎骨架（宣告 `lang="zh-TW"`、UTF-8、viewport meta、`Noto Sans TC` 非同步字型載入、`<header>`、`<main>`、`<section>`、`<dialog>`、`<footer>` 容器與 `css/`、`js/` 正確載入順序）

---

## Phase 2：基礎建設（阻塞前置作業）

**目的**：建立 `frontend-design` 視覺設計系統、Mobile-first RWD 佈局基礎、集中式靜態資料與共用工具

**⚠️ 關鍵關卡**：完成本階段前不得開始實作各使用者故事

- [X] T005 依據 `research.md` 的 `frontend-design` 兩階段定案，建立全站色票（`#FFFFFF`、`#F3F6FA`、`#18181B`、`#FFD43B`、`#3B5BDB`、`#F08C00`、`#06C755`）、漫畫粗墨線與硬邊陰影、`clamp()` 字級與 `prefers-reduced-motion` 規則於 `css/tokens.css`
- [X] T006 [P] 建立 Mobile-first RWD 斷點系統（`<= 767px`、`768px–1023px`、`>= 1024px`）、方格紙紋理區段容器、無障礙跳至主內容連結與全域鍵盤焦點樣式於 `css/layout.css`
- [X] T007 [P] 依 `data-model.md` 與 `contracts/site-data-contract.md` 建立集中式靜態資料模組 `js/site-data.js`（定義 `window.DeerFamilyData`：完整對應 `characters.md` 的三位角色並修正鄙視鴨圖片 `alt` 誤植、雙人搭檔與三角生態鏈資料、三項 `line_` 商品與預留 `externalUrl: ""` 欄位）
- [X] T008 建立 `js/main.js` 啟動初始化流程、共用安全 DOM 建構輔助工具、`aria-live="polite"` 提示通知列（Toast）與商品外部網址合法性驗證函式（嚴格驗證 `http:`／`https:`）

**檢核點**：基礎建設完成——各使用者故事可依序或平行展開實作

---

## Phase 3：使用者故事 1 - 瀏覽活潑主視覺與認識三位核心角色（優先級：P1）🎯 MVP

**目標**：交付活潑職場漫畫分鏡主視覺與三位核心角色（痞子鹿、歪嘴羊、鄙視鴨）的完整角色檔案展示

**獨立測試方式**：以本機靜態伺服器開啟 `index.html`，分別於 PC（`1280px`）與 Mobile（`375px`）視埠確認主視覺橫幅與三位角色的立繪、定位、外觀特徵、性格核心、經典口頭禪、代表動作及鄙視鴨正確 `alt` 說明皆完整呈現且無水平捲軸。

### 使用者故事 1 實作任務

- [X] T009 [P] [US1] 於 `index.html` 建立首頁職場漫畫分鏡主視覺（Hero）與角色快速跳轉標籤列結構（含 `<picture>` 優先載入 `images/web/banner.webp` 與 `images/banner.jpeg` 降級備援、行動按鈕與漫畫貼紙標語）
- [X] T010 [P] [US1] 於 `css/components.css` 撰寫首頁漫畫分鏡主視覺、角色快速定位列與三位角色獨立交錯舞台樣式（純白底無縫承接白底立繪、角色專屬識別色帶、外觀／性格核心／代表動作與預設口頭禪對話泡泡之 PC／Mobile RWD 版面）
- [X] T011 [US1] 於 `js/main.js` 實作 `renderHero()` 與 `renderCharacters()` 渲染函式，依 `js/site-data.js` 完整渲染痞子鹿、歪嘴羊、鄙視鴨立繪（`<picture>` + `loading="lazy"` + 寬高屬性 + 準確繁體中文 `alt`）與所有角色設定內容
- [X] T012 [US1] 於 `css/components.css` 加入首頁主視覺登場之單一俐落漫畫貼紙進場節奏，並確保 `prefers-reduced-motion: reduce` 下正確停用動態效果
- [X] T013 [US1] 於本機靜態伺服器實測 `index.html`（PC `1280px` 與 Mobile `375px`），確認 US1 主視覺與三大角色文案完整對齊 `characters.md`、無破圖且零水平捲軸

**檢核點**：此時使用者故事 1（MVP）已可完整瀏覽並於 PC／Mobile 獨立驗證

---

## Phase 4：使用者故事 2 - 探索角色互動關係與趣味語錄體驗（優先級：P2）

**目標**：以生動對照分鏡呈現「雙人搭檔」與「三角生態鏈」職場互動反差，並提供角色口頭禪切換與職場隨機吐槽機互動

**獨立測試方式**：於 PC（`1280px`）與 Mobile（`375px`）視埠檢視「職場生態鏈」兩大主題內容，並實際點擊每位角色的口頭禪按鈕與「職場隨機吐槽機」，確認對話泡泡即時更新、觸控點擊舒適且版面穩定不跳動。

### 使用者故事 2 實作任務

- [X] T014 [P] [US2] 於 `css/components.css` 撰寫「雙人搭檔（痞子鹿 × 歪嘴羊）」對照分鏡卡、「三角生態鏈（加入鄙視鴨）」關係面板、口頭禪對話泡泡互動回饋與「職場隨機吐槽機」之 PC／Mobile RWD 樣式
- [X] T015 [US2] 於 `js/main.js` 實作單一角色經典口頭禪循環切換邏輯（`handleCharacterQuoteSwitch()`），點擊後即時切換該角色下一句口頭禪並同步更新 `aria-live="polite"` 對話泡泡
- [X] T016 [US2] 於 `js/main.js` 實作 `renderRelationships()` 與「職場隨機吐槽機」互動函式（`handleRandomRoast()`），渲染完整雙人搭檔與三角生態鏈內容，並支援點擊抽出不同於前一次的隨機角色語錄
- [X] T017 [US2] 於 PC（`1280px`）與 Mobile（`375px`）視埠實測 `index.html` 之角色口頭禪切換、關係版面閱讀流暢度與隨機吐槽機觸控互動

**檢核點**：此時使用者故事 1 與 2 皆能獨立正常運作

---

## Phase 5：使用者故事 3 - 瀏覽販售商品（LINE 貼圖）與預留外部購買連結（優先級：P3）

**目標**：將三張 `line_` 開頭圖片打造為清晰可放大的 LINE 貼圖販售專區，並完整支援預留外部購買連結（無連結友善提示／有連結新分頁安全外連）

**獨立測試方式**：於商品專區核對三項貼圖商品資訊，測試點擊商品圖開啟原生 `<dialog>` 大圖預覽燈箱（含滑動、關閉鈕、遮罩點擊、`Esc` 鍵與焦點還原），並分別驗證 `js/site-data.js` 中 `externalUrl` 為空值與填入合法網址時之雙狀態行為。

### 使用者故事 3 實作任務

- [X] T018 [P] [US3] 於 `index.html` 建立販售商品專區容器與原生 `<dialog id="merch-lightbox">` 大圖預覽燈箱語意結構（含標題、對應角色、售價、可捲動大圖區、外連購買按鈕區與繁體中文關閉按鈕）
- [X] T019 [P] [US3] 於 `css/components.css` 撰寫販售商品三欄（PC）／兩欄（平板）／單欄（Mobile）貨架卡片、LINE 活力綠（`#06C755`）外連按鈕、連結準備中狀態按鈕與 `<dialog>` 燈箱樣式
- [X] T020 [US3] 於 `js/main.js` 實作 `renderMerchandise()`，渲染三項 `line_` 商品卡片（採用 `images/web/line_*_card.webp` 與原圖降級備援），並依 `externalUrl` 合法性自動切換「前往 LINE STORE（`target="_blank" rel="noopener noreferrer"`）」或「連結準備中（點擊顯示 Toast 友善提示）」
- [X] T021 [US3] 於 `js/main.js` 實作商品大圖預覽燈箱控制函式（`openMerchLightbox()` 與 `closeMerchLightbox()`），載入 `images/web/line_*_full.webp` 完整貼圖、同步燈箱內購買連結狀態，並實作點擊遮罩關閉、`Esc` 關閉與關閉後焦點還原
- [X] T022 [US3] 透過 `index.html` 與暫時修改 `js/site-data.js` 驗證商品未設定網址與已設定網址雙狀態行為（驗證後還原為預設空字串 `""`），並於 PC／Mobile 確認燈箱可流暢捲動檢視完整貼圖

**檢核點**：此時使用者故事 1、2、3 皆已完整運作且可獨立驗證

---

## Phase 6：使用者故事 4 - 跨裝置一致導覽與無障礙瀏覽體驗（優先級：P4）

**目標**：提供 PC 頂部導覽與 Mobile 漢堡抽屜選單、完整鍵盤操作與跨六種視埠寬度一致流暢的無障礙 RWD 體驗

**獨立測試方式**：於 `320px`、`375px`、`768px`、`1280px`、`1440px`、`1920px` 視埠逐一測試導覽列與行動抽屜選單跳轉、確認零水平捲軸，並僅以鍵盤 `Tab`、`Enter`、`Esc` 完成全站操作。

### 使用者故事 4 實作任務

- [X] T023 [P] [US4] 於 `index.html` 與 `css/components.css` 完善固定頂部導覽列（4 個區段錨點）、行動版漢堡抽屜選單（觸控目標 `>= 44×44px`）與頁尾結構及回頂部按鈕樣式
- [X] T024 [US4] 於 `js/main.js` 實作行動版導覽選單展開／收合邏輯（同步 `aria-expanded`、點擊導覽錨點或按 `Esc` 自動收合、視窗寬度切回桌面自動重置）與目前瀏覽區段導覽高亮
- [X] T025 [US4] 於 `320px`、`375px`、`768px`、`1280px`、`1440px`、`1920px` 六種視埠實測 `index.html`，確認導覽選單、元素間距、鍵盤導覽與 `scrollWidth <= innerWidth` 全部通過

**檢核點**：全部四項使用者故事皆已完成並通過雙視埠與無障礙驗證

---

## Phase 7：打磨與跨切面品質驗證

**目的**：完成繁體中文專案說明文件、`frontend-design` 視覺自我審視、靜態相容性驗證與端對端總驗收

- [X] T026 [P] 建立繁體中文專案說明文件 `README.md`（包含專案介紹、本機啟動與預覽方式、`scripts/optimize-images.py` 使用說明，以及於 `js/site-data.js` 填入商品外部網址與新增角色／貼圖的維護教學）
- [X] T027 [P] 依據 `frontend-design` 原則與 `specs/001-character-showcase-site/research.md` 執行視覺細節自我審視（檢查色彩對比、中文字距行寬、留白呼吸感、無制式範本痕跡）並微調 `css/tokens.css` 與 `css/components.css`
- [X] T028 驗證 `index.html`、`css/`、`js/`、`images/web/` 於 `http://localhost` 靜態伺服器與直接開啟 `file://` 本機路徑皆無斷鏈、無失效圖片且瀏覽器 Console 為 0 錯誤
- [X] T029 依據 `specs/001-character-showcase-site/quickstart.md` 執行完整端對端驗收流程，並於 PC 桌面視埠與 Mobile 行動視埠擷取畫面確認最終呈現品質

---

## 相依關係與執行順序

### 階段相依性

- **Phase 1（初始化）**：無前置相依，可立即開始（T001 → T002 → T003；T004 可與 T002/T003 平行）
- **Phase 2（基礎建設）**：相依於 Phase 1 完成，且為所有使用者故事之阻塞前置（T005、T006、T007 可平行，T008 接續 T007）
- **Phase 3（US1・P1 MVP）**：相依於 Phase 2 完成；完成即為可交付之 MVP
- **Phase 4（US2・P2）**：相依於 Phase 2 完成（口頭禪按鈕整合於 US1 渲染之角色舞台，故建議緊接 US1 之後完成）
- **Phase 5（US3・P3）**：相依於 Phase 2 完成，與 US2 無程式阻塞，可於 Phase 2 後獨立或與 US2 平行推進
- **Phase 6（US4・P4）**：相依於 Phase 2 完成，建議於核心區段骨架就緒後完成跨視埠總調校
- **Phase 7（打磨與總驗收）**：相依於 US1–US4 全部完成

### 各使用者故事平行執行範例

```bash
# Phase 2 基礎建設平行任務：
T005: 建立設計系統變數於 css/tokens.css
T006: 建立 RWD 斷點與基礎佈局於 css/layout.css
T007: 建立集中式靜態資料模組於 js/site-data.js

# Phase 3 (US1) 平行任務：
T009: 建立首頁主視覺與角色跳轉列於 index.html
T010: 撰寫主視覺與角色交錯舞台樣式於 css/components.css

# Phase 5 (US3) 平行任務：
T018: 建立販售商品專區與原生 dialog 燈箱結構於 index.html
T019: 撰寫商品貨架卡片與燈箱樣式於 css/components.css

# Phase 7 收尾平行任務：
T026: 建立繁體中文維護文件 README.md
T027: 進行 frontend-design 視覺審視與 css/tokens.css、css/components.css 微調
```

---

## 實作策略

### MVP 優先（先完成 US1）

1. 完成 Phase 1（初始化與圖片最佳化）與 Phase 2（設計系統與集中靜態資料）
2. 完成 Phase 3（US1：活潑主視覺＋三大角色完整檔案）
3. **檢核點驗證**：於 PC 與 Mobile 確認 MVP 頁面完整美觀、無水平捲軸

### 漸進交付

1. Phase 1 + Phase 2 → 穩固靜態架構與 `frontend-design` 設計底盤
2. 交付 US1 → 完整角色介紹站（MVP）
3. 交付 US2 → 補齊職場互動關係與趣味語錄體驗
4. 交付 US3 → 上線 LINE 貼圖販售專區、大圖燈箱與預留外連購買機制
5. 交付 US4 + Phase 7 → 行動選單無障礙打磨、`README.md` 與全視埠視覺驗收
