/* ==========================================================================
   鹿家職場宇宙 — 集中式靜態內容資料
   維護提醒：
   1. 欲啟用商品外部購買連結，只需將對應商品的 externalUrl 填入正式網址
      （例如 "https://store.line.me/stickershop/product/..."）即可自動啟用！
   2. 欲新增角色或貼圖商品，只需於 characters 或 merchandise 陣列新增項目。
   ========================================================================== */

window.DeerFamilyData = Object.freeze({
  siteTitle: "鹿家職場宇宙",
  siteTagline: "慣老闆、摸魚羊與厭世鴨的辦公室荒謬實錄",

  hero: {
    badge: "鹿家辦公室生存實錄",
    headingLines: ["慣老闆畫大餅，", "摸魚羊比讚，", "鄙視鴨翻白眼"],
    heading: "慣老闆畫大餅，摸魚羊比讚，鄙視鴨翻白眼",
    lead: "走進鹿家職場宇宙，認識辦公室裡最具喜劇反差的三位靈魂人物，一覽他們的經典語錄、三角生態鏈，以及讓聊天室秒變劇場的原創 LINE 貼圖。",
    bannerWebp: "images/web/banner.webp",
    bannerFallback: "images/banner.jpeg",
    bannerWidth: 1600,
    bannerHeight: 1200,
    bannerAlt:
      "鹿家職場辦公室主視覺：穿灰色西裝的痞子鹿老闆雙手插腰露齒奸笑，站在辦公桌後方盯著雙手抱頭崩潰的歪嘴羊員工",
    stickerCaption: "「這個案子很簡單，下班前順手弄一下就好。」",
    autoplayMs: 3500,
    slides: [
      {
        id: "slide-overtime",
        webp: "images/web/banner.webp",
        fallback: "images/banner.jpeg",
        width: 1600,
        height: 1200,
        objectPosition: "50% 50%",
        alt: "鹿家職場辦公室實況：穿灰色西裝的痞子鹿老闆雙手插腰露齒奸笑，站在辦公桌後方盯著雙手抱頭崩潰的歪嘴羊員工",
        caption: "「這個案子很簡單，下班前順手弄一下就好。」",
      },
      {
        id: "slide-boss-office",
        webp: "images/web/banner_boss_goat.webp",
        fallback: "images/banner_boss_goat.jpg",
        width: 1600,
        height: 1200,
        objectPosition: "50% 50%",
        alt: "老闆辦公室面談：痞子鹿大老闆微笑靠在主管椅上，歪嘴羊搓手鞠躬哈腰露出敷衍又算計的笑容",
        caption: "「好好好，老闆說得都對（內心盤算準時下班）。」",
      },
      {
        id: "slide-duck-selfie",
        webp: "images/web/banner_duck_goat.webp",
        fallback: "images/banner_duck_goat.jpg",
        width: 1200,
        height: 1600,
        objectPosition: "50% 22%",
        alt: "辦公室偷拍實況：毛茸茸鮮黃色鄙視鴨舉起手機翻白眼自拍，後方歪嘴羊正靠在辦公椅上打瞌睡摸魚",
        caption: "「喔，你開心就好。（順手拍下摸魚現行犯）」",
      },
    ],
  },

  characters: [
    {
      id: "deer",
      name: "痞子鹿",
      roleTag: "老闆",
      positioning: "慣老闆、狡詐型主管",
      themeColor: "amber",
      imageWebp: "images/web/deer.webp",
      imageFallback: "images/deer.png",
      imageWidth: 960,
      imageHeight: 1280,
      imageAlt:
        "痞子鹿（老闆）角色立繪：頂著咖啡色鹿角、身穿灰色西裝白襯衫與黑領帶，一手插口袋、一手比劃指揮並露出精明奸笑",
      appearance:
        "身穿灰色西裝、白襯衫與黑領帶，一手插口袋、一手指指點點，頂著招牌的咖啡色鹿角。臉上總掛著過度自信又帶點算計的露齒奸笑，眼神微瞇、充滿精明感。",
      traits: [
        {
          title: "擅長畫大餅與甩鍋",
          detail:
            "總把「共體時艱」、「年輕人不要計較薪水」掛在嘴邊，卻最喜歡用看似輕鬆的姿態指揮別人。",
        },
        {
          title: "極度精明狡詐",
          detail:
            "任何一點小事都能被他包裝成對公司的「重大貢獻」，功勞歸自己，黑鍋歸員工。",
        },
        {
          title: "痞氣十足",
          detail:
            "即使在壓榨員工，語氣依然油條、嘻皮笑臉，讓人又氣又拿他沒辦法。",
        },
      ],
      quotes: [
        "「年輕人，這是在幫你累積經驗，懂嗎？」",
        "「這個案子很簡單，下班前順手弄一下就好。」",
        "「我們公司就像一家人，別談錢，談錢傷感情！」",
      ],
      signatureAction: "單手插口袋、食指比劃指揮、露齒壞笑。",
      quoteButtonLabel: "再聽一句畫大餅",
    },
    {
      id: "goat",
      name: "歪嘴羊",
      roleTag: "員工",
      positioning: "薪水小偷、佛系摸魚大師",
      themeColor: "cobalt",
      imageWebp: "images/web/goat.webp",
      imageFallback: "images/goat.png",
      imageWidth: 960,
      imageHeight: 1280,
      imageAlt:
        "歪嘴羊（員工）角色立繪：有著環狀紋路棕角與山羊鬍、身穿深藍色連帽拉鍊外套與白 T-shirt，一手插口袋、一手敷衍比讚並露出歪嘴狡黠笑容",
      appearance:
        "穿著隨性的深藍色連帽拉鍊外套與白 T-shirt，同樣一手插口袋，另一手比出看似敷衍的「讚」。頭上有著環狀紋路的棕角與一小撮山羊鬍，眉毛一高一低，眼神略帶厭世與得意，嘴角歪向一邊露出「一切盡在不言中」的狡黠笑容。",
      traits: [
        {
          title: "表面配合、內心躺平",
          detail:
            "面對老闆的無理要求，表面上總是比讚說「沒問題」，轉頭就立刻尋找摸魚的空檔。",
        },
        {
          title: "打混摸魚專家",
          detail:
            "擅長把 10 分鐘的事拖成一天、把上廁所和泡咖啡當成神聖的例行公事，卻總能剛好踩在底線上不被開除。",
        },
        {
          title: "看破不說破",
          detail:
            "早就摸透老闆愛畫大餅的套路，乾脆用「領多少錢做多少事」的生存哲學反制。",
        },
      ],
      quotes: [
        "「好好好，老闆說得都對（比讚）。」",
        "「我剛剛一直在思考這個架構（其實在發呆／滑手機）。」",
        "「喔～那這件事我們明天早上再來詳細討論好了。」",
      ],
      signatureAction: "敷衍比讚、歪嘴冷笑、眼神飄移或裝忙。",
      quoteButtonLabel: "換一句摸魚藉口",
    },
    {
      id: "duck",
      name: "鄙視鴨",
      roleTag: "吐槽擔當",
      positioning: "無差別鄙視大師、全場最清醒的毒舌旁觀者",
      themeColor: "sun",
      imageWebp: "images/web/duck.webp",
      imageFallback: "images/duck.png",
      imageWidth: 960,
      imageHeight: 1280,
      imageAlt:
        "鄙視鴨（無差別厭世／高傲吐槽擔當）角色立繪：圓滾滾毛茸茸的鮮黃色小鴨，背著深藍色斜背包、雙手叉腰，露出半垂眼皮斜視白眼與嫌棄扁嘴",
      appearance:
        "圓滾滾、毛茸茸的鮮黃色小鴨身材，背著一個略顯俐落的深藍色斜背包，雙手叉腰、雙腳穩穩踩地，散發出「本鴨就是來視察你們有多蠢」的氣場。最招牌的是他那半垂的眼皮、極度不屑的斜視白眼，以及微微向下撇、寫滿「嫌棄」二字的橘色扁嘴。",
      traits: [
        {
          title: "眾生平等的鄙視感",
          detail:
            "不分貴賤、不論職位，在他眼裡所有人的操作都略顯可笑。不管是高層畫大餅、同事裝忙，還是路人講廢話，他都一律送上最純粹的白眼。",
        },
        {
          title: "反差萌的霸氣",
          detail:
            "外表是毫無殺傷力的毛茸茸萌物，內心卻住著一個看透世態炎涼的老靈魂，這種「越可愛、越不屑」的強烈反差，讓他的每句吐槽都特別有喜感。",
        },
        {
          title: "冷眼旁觀、懶得解釋",
          detail:
            "很少主動起衝突，通常只是背著他的小包包站在一旁叉腰斜眼看，用一個眼神就能讓對方自己心虛。",
        },
      ],
      quotes: [
        "「蛤？你認真的嗎？」",
        "「喔，你開心就好。（配白眼）」",
        "「演完了嗎？演完我要走了。」",
        "「就這？我還以為有多厲害。」",
      ],
      signatureAction: "雙手叉腰、頭微抬、眼珠斜飄到極致、嘴角下撇冷哼。",
      quoteButtonLabel: "接收一次白眼吐槽",
    },
  ],

  relationshipGroups: [
    {
      id: "duo-office",
      title: "雙人搭檔（痞子鹿 × 歪嘴羊）",
      subtitle: "虛偽客套 vs. 敷衍應付",
      involvedCharacterIds: ["deer", "goat"],
      points: [
        {
          label: "互相傷害的職場搭檔",
          description:
            "痞子鹿以為自己把員工拿捏得死死的，其實歪嘴羊早就把他的話當耳邊風；一個每天想著怎麼用最低成本榨乾對方，另一個每天想著怎麼用最少力氣準時下班。",
        },
        {
          label: "喜劇反差",
          description:
            "兩人的表情都有一種「自以為聰明」的痞氣，搭配在一起非常適合表現職場上「虛偽客套 vs. 敷衍應付」的幽默日常。",
        },
      ],
    },
    {
      id: "trio-ecosystem",
      title: "三角生態鏈（加入鄙視鴨）",
      subtitle: "頂級吃瓜群眾的無差別降維打擊",
      involvedCharacterIds: ["deer", "goat", "duck"],
      points: [
        {
          label: "面對痞子鹿（老闆）",
          description:
            "痞子鹿最喜歡對別人指手畫腳、講大道理，但遇到鄙視鴨完全踢到鐵板——鄙視鴨連反駁都懶，直接一個叉腰斜眼，就讓痞子鹿的畫大餅顯得像在唱獨角戲。",
        },
        {
          label: "面對歪嘴羊（員工）",
          description:
            "歪嘴羊自以為摸魚技巧天衣無縫、總在旁邊敷衍比讚，殊不知鄙視鴨早就看穿一切，心裡只覺得「這傢伙裝忙的演技也太差了吧」。",
        },
        {
          label: "整體定位",
          description:
            "如果說痞子鹿是「虛偽耍痞」，歪嘴羊是「敷衍擺爛」，那鄙視鴨就是整個世界裡唯一不受影響、負責用眼神吐槽這一切的頂級吃瓜群眾。",
        },
      ],
    },
  ],

  merchandise: [
    {
      id: "line-deer-1",
      title: "就是這麼痞：痞子鹿登場",
      creator: "AngelCatCH",
      characterId: "deer",
      characterName: "痞子鹿",
      priceLabel: "NT$42",
      description:
        "粗獷手繪線條搭配一臉「看穿一切」的痞笑表情，不按牌理出牌的痞子鹿正式報到，讓你的對話框瞬間充滿個性。",
      cardImageWebp: "images/web/line_deer_1_card.webp",
      fullImageWebp: "images/web/line_deer_1_full.webp",
      imageFallback: "images/line_deer_1.png",
      cardWidth: 730,
      cardHeight: 954,
      imageAlt:
        "LINE 貼圖《就是這麼痞：痞子鹿登場》商品預覽圖，包含多款痞子鹿日常搞笑表情貼圖",
      // 後續上架可直接填入正式商品網址，例如："https://store.line.me/stickershop/product/..."
      externalUrl: "https://store.line.me/stickershop/product/38795870/zh-Hant",
      linkLabel: "前往 LINE STORE",
      pendingLabel: "連結準備中",
    },
    {
      id: "line-deer-happy",
      title: "痞子鹿賀歲：羊年大吉發大財",
      creator: "AngelCatCH",
      characterId: "deer",
      characterName: "痞子鹿",
      priceLabel: "NT$60",
      description:
        "超有態度的痞子鹿來跟大家拜年啦！滿臉笑容拱手祝你羊年大吉、紅包拿來、財源滾滾，過年走春拜年用這組最喜氣。",
      cardImageWebp: "images/web/line_deer_happy_card.webp",
      fullImageWebp: "images/web/line_deer_happy_full.webp",
      imageFallback: "images/line_deer_happy.png",
      cardWidth: 730,
      cardHeight: 954,
      imageAlt:
        "LINE 貼圖《痞子鹿賀歲：羊年大吉發大財》商品預覽圖，包含各式拜年喜氣與紅包貼圖",
      // 後續上架可直接填入正式商品網址
      externalUrl: "https://store.line.me/stickershop/product/38827683/zh-Hant",
      linkLabel: "前往 LINE STORE",
      pendingLabel: "連結準備中",
    },
    {
      id: "line-goat",
      title: "歪嘴羊的日常碎念",
      creator: "AngelCatCH",
      characterId: "goat",
      characterName: "歪嘴羊",
      priceLabel: "NT$42",
      description:
        "穿著連帽外套、總是露出一抹神祕微笑的黑白線條山羊。無論是敷衍、按讚還是內心戲爆發，都能幫你精準表達。",
      cardImageWebp: "images/web/line_goat_card.webp",
      fullImageWebp: "images/web/line_goat_full.webp",
      imageFallback: "images/line_goat.png",
      cardWidth: 730,
      cardHeight: 954,
      imageAlt:
        "LINE 貼圖《歪嘴羊的日常碎念》商品預覽圖，包含多款黑白手繪歪嘴羊日常吐槽貼圖",
      // 後續上架可直接填入正式商品網址
      externalUrl: "https://store.line.me/stickershop/product/38784633/zh-Hant",
      linkLabel: "前往 LINE STORE",
      pendingLabel: "連結準備中",
    },
    {
      id: "line-duck",
      title: "鄙視鴨的日常",
      creator: "AngelCatCH",
      characterId: "duck",
      characterName: "鄙視鴨",
      priceLabel: "NT$60",
      description:
        "毛茸茸的外表下，藏著一顆看透世俗的靈魂。背上小側背包，用最無辜的眼神給予最精準的鄙視。日常聊天、敷衍同事、吐槽朋友必備！",
      cardImageWebp: "images/web/line_duck_card.webp",
      fullImageWebp: "images/web/line_duck_full.webp",
      imageFallback: "images/line_duck.jpg",
      cardWidth: 593,
      cardHeight: 759,
      imageAlt:
        "LINE 貼圖《鄙視鴨的日常》商品預覽圖，包含多款毛茸茸鮮黃小鴨翻白眼吐槽與賀歲表情貼圖",
      // 後續上架可直接填入正式商品網址
      externalUrl: "https://store.line.me/stickershop/product/38933206/",
      linkLabel: "前往 LINE STORE",
      pendingLabel: "連結準備中",
    },
  ],
});
