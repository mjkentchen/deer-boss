# 靜態資料模型：鹿家職場宇宙角色介紹與商品展示靜態網站

**功能目錄**：`specs/001-character-showcase-site`  
**日期**：2026-12-21  
**資料存放位置**：`js/site-data.js`（純靜態前端資料模組，對齊 `characters.md` 與 `images/`）

---

## 實體總覽與關聯

```text
SiteContent (網站根資料)
├── hero (首頁主視覺設定)
├── characters [3+] ──────────┐
│   └── quotes [3+]           │ 角色 ID 參照
├── relationshipGroups [2+] ──┤ (involvedCharacterIds)
│   └── highlights [2+]       │
└── merchandise [3+] ─────────┘ (characterId)
```

---

## 1. 角色實體（`Character`）

對應 `characters.md` 中每位核心角色的完整設定。

| 欄位名稱 | 型別 | 必填 | 說明與驗證規則 |
|----------|------|------|----------------|
| `id` | `string` | 是 | 唯一識別碼（小寫英數，如 `"deer"`、`"goat"`、`"duck"`），亦用於錨點跳轉與樣式主題對應 |
| `name` | `string` | 是 | 角色主名稱（如 `"痞子鹿"`、`"歪嘴羊"`、`"鄙視鴨"`） |
| `roleTag` | `string` | 是 | 簡短身分標籤（如 `"老闆"`、`"員工"`、`"吐槽擔當"`） |
| `positioning` | `string` | 是 | 完整角色定位（與 `characters.md` 一致） |
| `themeColor` | `string` | 是 | 角色代表主題色鍵值（`"amber"`、`"cobalt"`、`"sun"`） |
| `imageWebp` | `string` | 是 | 最佳化 WebP 圖片相對路徑（如 `"images/web/deer.webp"`） |
| `imageFallback` | `string` | 是 | 原始圖片相對路徑（如 `"images/deer.png"`） |
| `imageWidth` | `number` | 是 | 圖片固有寬度像素值（防範版面位移） |
| `imageHeight` | `number` | 是 | 圖片固有高度像素值（防範版面位移） |
| `imageAlt` | `string` | 是 | 準確的繁體中文替代文字（必須修正鄙視鴨原檔誤植，明確描述角色名稱與外觀特徵） |
| `appearance` | `string` | 是 | 外觀特徵完整敘述 |
| `traits` | `Array<{ title: string, detail: string }>` | 是 | 性格核心清單（至少 1 筆，每筆含小標與說明） |
| `quotes` | `string[]` | 是 | 經典口頭禪清單（至少 1 句，供預設顯示與互動切換） |
| `signatureAction` | `string` | 是 | 代表動作說明 |
| `quoteButtonLabel` | `string` | 是 | 活潑的語錄互動按鈕文字（如 `"再聽一句畫大餅"`、`"換一句摸魚藉口"`、`"接收一次白眼吐槽"`） |

### 預設初始資料對照

1. `deer`（痞子鹿｜老闆）→ `images/deer.png`（3 句口頭禪）
2. `goat`（歪嘴羊｜員工）→ `images/goat.png`（3 句口頭禪）
3. `duck`（鄙視鴨｜無差別厭世／高傲吐槽擔當）→ `images/duck.png`（4 句口頭禪）

---

## 2. 角色關係組實體（`RelationshipGroup`）

對應 `characters.md` 第四章「角色互動與化學反應」。

| 欄位名稱 | 型別 | 必填 | 說明與驗證規則 |
|----------|------|------|----------------|
| `id` | `string` | 是 | 唯一識別碼（如 `"duo-office"`、`"trio-ecosystem"`） |
| `title` | `string` | 是 | 關係組主標（如 `"雙人搭檔（痞子鹿 × 歪嘴羊）"`、`"三角生態鏈（加入鄙視鴨）"`） |
| `subtitle` | `string` | 是 | 簡短情境副標（如 `"虛偽客套 vs. 敷衍應付"`、`"頂級吃瓜群眾的無差別降維打擊"`） |
| `involvedCharacterIds` | `string[]` | 是 | 對應 `Character.id` 之陣列，供顯示角色小頭像與識別色 |
| `points` | `Array<{ label: string, description: string }>` | 是 | 關係重點清單（至少 2 筆，完整還原 `characters.md` 內容） |

---

## 3. 販售商品實體（`MerchandiseItem`）

對應 `images/` 中所有以 `line_` 開頭的商品圖片，並內建後續網路購買連結擴充機制。

| 欄位名稱 | 型別 | 必填 | 說明與驗證規則 |
|----------|------|------|----------------|
| `id` | `string` | 是 | 唯一識別碼（如 `"line-deer-1"`、`"line-deer-happy"`、`"line-goat"`） |
| `title` | `string` | 是 | 商品完整名稱（如 `"就是這麼痞：痞子鹿登場"`） |
| `creator` | `string` | 是 | 創作者名稱（`"AngelCatCH"`） |
| `characterId` | `string` | 是 | 對應 `Character.id`（用於標籤顯示與主題色點綴） |
| `characterName` | `string` | 是 | 對應角色繁體中文名稱（如 `"痞子鹿"`、`"歪嘴羊"`） |
| `priceLabel` | `string` | 是 | 參考售價顯示文字（如 `"NT$42"`、`"NT$60"`） |
| `description` | `string` | 是 | 簡短活潑的商品介紹文案（繁體中文） |
| `cardImageWebp` | `string` | 是 | 卡片專用裁切最佳化縮圖（如 `"images/web/line_deer_1_card.webp"`） |
| `fullImageWebp` | `string` | 是 | 大圖燈箱用完整貼圖 WebP（如 `"images/web/line_deer_1_full.webp"`） |
| `imageFallback` | `string` | 是 | 原始 `line_` PNG 圖片路徑（如 `"images/line_deer_1.png"`） |
| `imageAlt` | `string` | 是 | 繁體中文商品圖片替代文字 |
| `externalUrl` | `string` | 否 | **預留外部網路購買連結**。允許為空字串 `""`；若非空，必須為合法 `https://` 或 `http://` 開頭之網址 |
| `linkLabel` | `string` | 否 | 已啟用外部連結時之按鈕文字（預設 `"前往 LINE STORE"`） |
| `pendingLabel` | `string` | 否 | 尚未填入連結時之按鈕文字（預設 `"連結準備中"`） |

### 商品外部連結狀態轉換規則

```text
[未設定連結：externalUrl 為 "" 或無效網址]
   ├── 商品卡片顯示狀態標籤：「連結準備中」
   ├── 圖片點擊：開啟大圖預覽燈箱（可完整檢視全套貼圖）
   └── 購買按鈕點擊：不導頁，於畫面顯示友善繁體中文提示（「此商品外部購買連結準備中，敬請期待！」）

          │  站方於 js/site-data.js 填入有效 https://... 網址
          ▼

[已設定連結：externalUrl 為合法 http(s):// 網址]
   ├── 商品卡片顯示 LINE 活力綠外連按鈕：「前往 LINE STORE」
   ├── 圖片點擊：開啟大圖預覽燈箱（燈箱內同步提供外連購買按鈕）
   └── 購買按鈕點擊：以新分頁安全開啟外部商品頁（target="_blank" rel="noopener noreferrer"）
```

---

## 4. 頁面互動執行期狀態（`UiState`）

純記憶體內前端互動狀態，不寫入後端或 Cookie：

- `activeQuoteIndexByCharacter`: `Record<string, number>` — 追蹤每位角色目前顯示的口頭禪索引，點擊切換時循環遞增。
- `mobileMenuOpen`: `boolean` — 行動版導覽選單展開／收合狀態（點選連結或 `Esc` 自動收合）。
- `activeLightboxMerchId`: `string | null` — 目前開啟大圖預覽的商品 ID；關閉時歸回 `null` 並將鍵盤焦點還原至原觸發按鈕。
- `toastMessage`: `string | null` — 點擊「連結準備中」商品或觸發趣味提示時短暫顯示之無障礙通知訊息（`aria-live="polite"`）。
