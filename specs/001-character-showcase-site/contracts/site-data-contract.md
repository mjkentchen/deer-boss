# 靜態資料與前端介面契約：鹿家職場宇宙靜態網站

**功能目錄**：`specs/001-character-showcase-site`  
**日期**：2026-12-21  
**適用範圍**：本專案為純靜態網站，無後端 REST／GraphQL API；本契約定義靜態內容資料介面（`window.DeerFamilyData`）與使用者可見的關鍵互動行為規格。

---

## 一、靜態內容資料契約（`js/site-data.js`）

`js/site-data.js` 必須在 `js/main.js` 之前載入，並於全域提供唯讀結構 `window.DeerFamilyData`：

```text
window.DeerFamilyData = {
  siteTitle: string,                // 網站名稱（繁體中文）
  siteTagline: string,              // 網站副標題（繁體中文）
  hero: {
    heading: string,                // 主視覺大標
    lead: string,                   // 開場簡介
    bannerWebp: string,             // images/web/banner.webp
    bannerFallback: string,         // images/banner.jpeg
    bannerWidth: number,            // 1600
    bannerHeight: number,           // 1200
    bannerAlt: string,              // 繁體中文主視覺說明
    stickerCaption: string          // 主視覺漫畫對話小貼紙文案
  },
  characters: Character[],          // 詳見 data-model.md，初始 3 筆
  relationshipGroups: RelationshipGroup[], // 初始 2 筆
  merchandise: MerchandiseItem[]    // 詳見 data-model.md，初始 3 筆（所有 line_ 圖片）
}
```

### 外部連結合法性驗證契約

`js/main.js` 判斷商品是否已啟用外部連結時，必須遵守以下驗證規則：
1. 去除前後空白後非空字串。
2. 必須通過 `new URL(value)` 解析，且 `protocol` 嚴格限定為 `https:` 或 `http:`（禁止 `javascript:` 等不安全協議）。
3. 驗證通過時渲染為 `<a href="..." target="_blank" rel="noopener noreferrer">`，並於商品卡片與大圖預覽燈箱同步啟用。
4. 驗證未通過或為空字串時，渲染為非導頁的 `<button type="button" data-status="pending">`，點擊後透過 `aria-live="polite"` 提示條告知訪客連結準備中。

---

## 二、前端互動介面與無障礙契約

### 1. 頂部導覽列（Desktop & Mobile）
- **區段連結**：必須包含 4 個語意錨點連結：`#hero`（首頁）、`#characters`（角色介紹）、`#relationships`（職場生態鏈）、`#merchandise`（販售商品）。
- **行動版切換鈕**（`<= 767px` 顯示）：
  - 具備 `aria-expanded="true|false"`、`aria-controls` 與清楚繁體中文 `aria-label`（如「開啟導覽選單」／「關閉導覽選單」）。
  - 觸控目標尺寸至少 `44×44px`。
  - 點擊任一導覽連結或按下 `Esc` 時自動收合選單。

### 2. 角色口頭禪互動與職場隨機吐槽機
- **單一角色語錄切換**：每位角色區塊皆提供 1 顆互動按鈕，點擊後依序切換顯示該角色的下一句經典口頭禪，對話泡泡具明確視覺回饋（尊重 `prefers-reduced-motion: reduce`）且以 `aria-live="polite"` 通知變更。
- **職場隨機吐槽機**（位於角色關係區下方）：提供 1 顆趣味互動按鈕（如「來一句今日職場實話」），點擊後自所有角色語錄池中抽出不同於前一次的語錄，顯示發言角色小標籤與口頭禪，強化整體活潑感。

### 3. 販售商品卡片與大圖預覽燈箱（`<dialog>`）
- **卡片互動**：
  - 點擊商品縮圖或「放大看全套貼圖」按鈕 → 開啟 `<dialog id="merch-lightbox">`，載入該商品完整貼圖（`fullImageWebp`，失效時自動回退至 `imageFallback`）。
  - 燈箱標頭顯示商品標題、對應角色與售價；燈箱底部顯示外部購買連結（依上述連結契約自動切換「前往 LINE STORE」或「連結準備中」）。
- **關閉契約**：
  - 點擊右上角繁體中文關閉按鈕（觸控區域 `>= 44×44px`）。
  - 點擊燈箱外部遮罩區域。
  - 按下鍵盤 `Esc` 鍵。
  - 關閉後必須恢復頁面正常捲動，並將焦點還原至原本觸發開啟燈箱的按鈕。

### 4. RWD 視埠檢核契約

| 視埠分類 | 測試寬度 | 必備版面表現 |
|----------|----------|--------------|
| 極窄手機 | `320px` | 零水平捲軸、所有文字不截斷、按鈕完整可點 |
| 標準手機（Mobile） | `375px` / `390px` | 行動選單運作正常、角色與商品單欄清晰排列、觸控元件 `>= 44px` |
| 平板（Tablet） | `768px` | 兩欄商品排列與適當留白、零元素重疊 |
| 桌面（PC） | `1280px` / `1440px` | 完整頂部導覽、主視覺雙欄分鏡、角色交錯大舞台、商品三欄並排 |
| 寬螢幕 | `1920px` | 內容區具合理最大寬度（`max-width: 1200px`）置中呈現，不過度拉伸 |
