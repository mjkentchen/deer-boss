# 鹿家職場宇宙｜角色介紹與 LINE 貼圖靜態網站

以純靜態網頁技術打造的「鹿家職場宇宙（Deer Family）」角色介紹與原創 LINE 貼圖商品展示網站，完整支援 **PC 桌面版**、**平板**與 **Mobile 行動版**響應式設計（RWD），並全程採用繁體中文（`zh-TW`）。

## 網站亮點

- **職場漫畫單行本視覺風格與自動輪播主視覺**：以純白畫布無縫承接角色立繪，首頁整合 3 張職場情境圖（`banner.jpeg`、`banner_boss_goat.jpg`、`banner_duck_goat.jpg`）為支援自動播放、滑鼠懸停暫停、點擊切換、手機左右滑動與同步語錄貼紙的主視覺輪播。
- **三位核心角色檔案**：完整呈現 [characters.md](characters.md) 中的 **痞子鹿（老闆）**、**歪嘴羊（員工）** 與 **鄙視鴨（無差別厭世／高傲吐槽擔當）**，支援點擊切換每位角色的經典口頭禪對話泡泡。
- **角色互動與職場生態鏈**：呈現「雙人搭檔」與「三角生態鏈」對比，並內建「今日職場隨機吐槽機」趣味互動。
- **LINE 原創貼圖販售專區**：整合 `images/` 中所有 `line_` 開頭商品圖片，支援點擊放大檢視全套貼圖（原生 `<dialog>` 大圖預覽燈箱），並為每項商品預留可隨時啟用的外部購買網址欄位。
- **純靜態零後端依賴**：同時支援靜態網頁伺服器（GitHub Pages、Cloudflare Pages、Netlify）與直接雙擊開啟 `index.html` 本機預覽。

## 目錄結構

```text
.
├── index.html                  # 主頁（語意化 HTML5，lang="zh-TW"）
├── css/
│   ├── tokens.css              # 色彩色票、字級、線框與動效設計系統變數
│   ├── layout.css              # Mobile-first RWD 斷點與基礎佈局容器
│   └── components.css          # 導覽、主視覺、角色舞台、生態鏈、商品卡與燈箱樣式
├── js/
│   ├── site-data.js            # 集中式靜態資料（角色、互動關係、商品與外部網址設定）
│   └── main.js                 # 介面渲染、互動語錄、燈箱與行動導覽選單邏輯
├── scripts/
│   └── optimize-images.py      # 離線圖片最佳化腳本（輸出 WebP 至 images/web/）
├── images/                     # 原始高解析度圖片素材（完整保留）
│   └── web/                    # 網頁顯示用最佳化 WebP 與商品裁切圖
└── characters.md               # 角色設定原始資料
```

## 本機預覽方式

### 方法一：使用 Python 啟動本機靜態伺服器（推薦）

```bash
python3 -m http.server 8080
```

接著於瀏覽器開啟 `http://localhost:8080/`。

### 方法二：直接開啟靜態檔案

直接以瀏覽器開啟專案根目錄的 `index.html`（本網站未依賴 ES Module CORS 或後端 API，離線環境亦可完整運作）。

## 如何填入正式商品購買連結

所有商品資料集中於 `js/site-data.js` 的 `merchandise` 陣列中。若要啟用某項貼圖商品的外部購買連結，只需將該項目的 `externalUrl` 填入正式網址（須以 `https://` 或 `http://` 開頭）：

```javascript
{
  id: "line-deer-1",
  title: "就是這麼痞：痞子鹿登場",
  // 將空字串改為正式 LINE STORE 連結即可自動切換為綠色「前往 LINE STORE」按鈕
  externalUrl: "https://store.line.me/stickershop/product/你的商品編號/zh-Hant",
}
```

- **未填寫網址（`""`）**：按鈕自動顯示「連結準備中」，點擊後呈現友善提示，不會產生失效連結。
- **已填寫合法網址**：商品卡片與大圖預覽燈箱內的按鈕將自動切換為 LINE 活力綠「前往 LINE STORE」，點擊後於新分頁安全開啟。

## 重新產生最佳化圖片

若未來新增或更換 `images/` 內的原始圖片，可執行以下指令更新 `images/web/` 的輕量 WebP 版本（需安裝 Python 3 與 Pillow）：

```bash
python3 scripts/optimize-images.py
```
