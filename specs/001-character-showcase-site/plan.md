# 實作計畫：鹿家職場宇宙角色介紹與商品展示靜態網站

**分支**：`001-character-showcase-site` | **日期**：2026-12-21 | **規格書**：[spec.md](spec.md)

**輸入**：來自 `/specs/001-character-showcase-site/spec.md` 的功能規格書

**備註**：本實作計畫依據專案憲章 v1.0.0 與 `frontend-design` 設計原則以繁體中文撰寫。

## 摘要

本專案將打造一個純靜態、活潑且具高度辨識度的「鹿家職場宇宙」角色介紹與 LINE 貼圖商品展示網站，完整呈現 `characters.md` 中的三位核心角色（痞子鹿、歪嘴羊、鄙視鴨）及其雙人／三角職場互動關係，並將 `images/` 中三張 `line_` 開頭圖片整合為支援大圖燈箱預覽與可配置外部購買連結的販售商品專區。技術上採用零框架、零後端依賴的純原生 HTML5 + 模組化 CSS3 + 原生 JavaScript（支援 `http://` 與 `file://` 本機預覽），結合 Python Pillow 靜態圖片最佳化腳本大幅降低行動裝置載入流量，並遵循 `frontend-design` 兩階段設計規劃，以「職場漫畫單行本 × 辦公室貼紙簿」視覺語言貫穿 PC 桌面版與 Mobile 行動版 RWD 體驗。

## 技術脈絡

**語言／標準**：HTML5（`lang="zh-TW"`）、CSS3（CSS Custom Properties、Flexbox、Grid、`clamp()`）、原生瀏覽器 JavaScript（ES2020+，採 `defer` 傳統腳本確保本機 `file://` 與靜態伺服器雙相容）；離線輔助圖片最佳化腳本使用 Python 3 + Pillow

**主要相依套件**：前端零第三方框架或運行時套件（僅非同步預載 Google Fonts `Noto Sans TC` 並提供完整台灣系統黑體離線備援）

**資料儲存**：無後端資料庫；所有角色、互動關係與販售商品（含預留 `externalUrl` 欄位）集中維護於純靜態檔案 `js/site-data.js`，圖片素材存放於 `images/`（原圖）與 `images/web/`（最佳化 WebP）

**測試與驗證方式**：瀏覽器多視埠實測（`320px`、`375px`、`768px`、`1280px`、`1440px`）驗證零水平捲軸與視覺呈現、鍵盤無障礙操作檢核、商品連結雙狀態（未設網址／已設網址）測試與主控台零錯誤檢核

**目標平台**：現代桌面與行動瀏覽器（Chrome、Safari、Firefox、Edge 最新兩版），可部署於 GitHub Pages、Cloudflare Pages、Netlify 或本機靜態伺服器

**專案類型**：靜態響應式網站（Static RWD Web Application）

**效能目標**：透過 `images/web/` WebP 最佳化將頁面圖片總傳輸量由原始約 26MB 降至 1MB 以內；首屏 `banner` 即時載入，其餘圖片採 `loading="lazy"` 並固定寬高比避免版面位移（CLS < 0.1）

**技術限制**：純靜態免後端、全繁體中文（`zh-TW`）、PC 與 Mobile 零非預期水平捲軸、保留 `images/` 原圖不更動、三項 `line_` 商品皆預留外部網址擴充欄位

**規模／範圍**：單頁多區段靜態網站（首頁主視覺、3 位角色獨立舞台與口頭禪互動、2 組角色互動關係與隨機吐槽機、3 項 LINE 貼圖販售商品與原生 `<dialog>` 大圖燈箱、RWD 導覽列與頁尾）

## 憲章檢核（Constitution Check）

*關卡：Phase 0 研究前初檢與 Phase 1 設計完成後複檢皆已通過。*

- [x] **I. 靜態優先架構**：全站為純靜態 HTML/CSS/JS 與靜態圖片，零後端伺服器與資料庫依賴，採相對路徑並相容靜態託管與本機 `file://`／`http.server` 預覽。
- [x] **II. 響應式網頁設計（RWD）**：採 Mobile-first 斷點規劃（行動 `<= 767px`、平板 `768px–1023px`、桌面 `>= 1024px`），並於 `320px`–`1920px` 維持零水平溢位、行動版觸控目標 `>= 44×44px` 與可收合行動導覽選單。
- [x] **III. 全繁體中文規範（不可妥協）**：`plan.md`、`research.md`、`data-model.md`、`contracts/`、`quickstart.md` 與網站前台全部文案、標籤、`alt` 說明皆採繁體中文，且 HTML 宣告 `lang="zh-TW"`。
- [x] **IV. 簡潔設計與靜態效能**：零重型前端框架；透過離線 `scripts/optimize-images.py` 產生輕量 WebP 與聚焦卡片縮圖，搭配 `<picture>` 降級回原圖與 `loading="lazy"`，兼顧速度與簡潔。
- [x] **V. 語意化標記與視覺驗證**：採用 `<header>`、`<nav>`、`<main>`、`<section>`、`<article>`、`<dialog>`、`<footer>` 語意結構，修正鄙視鴨圖片 `alt` 誤植，並規劃於 `quickstart.md` 與實作階段執行 PC 與 Mobile 雙視埠實測截圖驗證。

## 專案結構

### 文件目錄（本功能）

```text
specs/001-character-showcase-site/
├── spec.md                            # 功能規格書
├── plan.md                            # 本檔案（/speckit-plan 輸出）
├── research.md                        # Phase 0 輸出（技術決策與 frontend-design 設計系統）
├── data-model.md                      # Phase 1 輸出（靜態資料模型與商品連結狀態機）
├── quickstart.md                      # Phase 1 輸出（啟動與端對端驗收指南）
├── checklists/
│   └── requirements.md                # 規格品質檢核表
├── contracts/
│   └── site-data-contract.md          # Phase 1 輸出（靜態資料與前端互動契約）
└── tasks.md                           # Phase 2 輸出（由 /speckit-tasks 建立）
```

### 原始碼目錄（儲存庫根目錄）

```text
index.html                             # 靜態網站主頁（語意化 HTML5 骨架，lang="zh-TW"）
css/
├── tokens.css                         # 色彩色票、字體層級、漫畫線框與間距 Design Tokens
├── layout.css                         # Mobile-first RWD 斷點、網格容器與區段結構
└── components.css                     # 導覽列、主視覺分鏡、角色舞台、對話泡泡、商品卡與燈箱樣式
js/
├── site-data.js                       # 集中式靜態內容資料（角色、關係與含 externalUrl 之商品清單）
└── main.js                            # 互動渲染、行動選單、口頭禪切換、吐槽機、商品連結狀態與燈箱控制
scripts/
└── optimize-images.py                 # 離線圖片最佳化腳本（產出 WebP 與 LINE 商品裁切縮圖）
images/
├── banner.jpeg                        # 既有主視覺原圖（保留不動）
├── deer.png                           # 既有痞子鹿立繪原圖（保留不動）
├── goat.png                           # 既有歪嘴羊立繪原圖（保留不動）
├── duck.png                           # 既有鄙視鴨立繪原圖（保留不動）
├── line_deer_1.png                    # 既有商品原圖（保留不動）
├── line_deer_happy.png                # 既有商品原圖（保留不動）
├── line_goat.png                      # 既有商品原圖（保留不動）
└── web/                               # 最佳化 WebP 靜態圖（banner、角色與商品 card/full 版）
README.md                              # 繁體中文專案說明與外部商品連結維護指南
```

**結構決策**：採用「純原生靜態網站」於儲存庫根目錄直接交付（`index.html`、`css/`、`js/`、`images/`），無需額外編譯打包層；將所有文字內容與商品外部網址集中管理於 `js/site-data.js`，並以 `images/web/` 承載輕量最佳化圖片以解決原始 PNG 檔案過大與長型 LINE 截圖不易辨識的問題。

## 複雜度追蹤（Complexity Tracking）

> 本計畫完全符合專案憲章五項原則，無需破例或額外複雜度豁免。

| 例外項目 | 為何需要 | 拒絕較簡潔替代方案的原因 |
|----------|----------|--------------------------|
| 無 | — | — |
