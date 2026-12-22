/* ==========================================================================
   鹿家職場宇宙 — 前端互動與資料渲染控制
   純原生瀏覽器 JavaScript（支援 http:// 與 file:// 本機預覽）
   ========================================================================== */

(function initDeerFamilyApp() {
  "use strict";

  const data = window.DeerFamilyData;
  if (!data) {
    return;
  }

  const characterMap = new Map(data.characters.map((char) => [char.id, char]));
  const quoteIndices = new Map(data.characters.map((char) => [char.id, 0]));
  let lastRoastKey = "";
  let toastTimer = null;
  let lastLightboxTrigger = null;

  /* ------------------------------------------------------------------------
     共用輔助函式
     ------------------------------------------------------------------------ */
  function createEl(tag, options = {}) {
    const el = document.createElement(tag);
    if (options.className) el.className = options.className;
    if (options.text) el.textContent = options.text;
    if (options.attrs) {
      Object.entries(options.attrs).forEach(([key, val]) => {
        if (val !== undefined && val !== null) {
          el.setAttribute(key, String(val));
        }
      });
    }
    return el;
  }

  function createPicture(webpSrc, fallbackSrc, alt, width, height, eager) {
    const picture = createEl("picture");
    if (webpSrc) {
      const source = createEl("source", {
        attrs: { srcset: webpSrc, type: "image/webp" },
      });
      picture.appendChild(source);
    }

    const imgAttrs = {
      src: fallbackSrc,
      alt: alt,
      decoding: "async",
    };
    if (width) imgAttrs.width = width;
    if (height) imgAttrs.height = height;
    if (eager) {
      imgAttrs.fetchpriority = "high";
    } else {
      imgAttrs.loading = "lazy";
    }

    const img = createEl("img", { attrs: imgAttrs });
    picture.appendChild(img);
    return picture;
  }

  function getValidExternalUrl(rawUrl) {
    if (typeof rawUrl !== "string") return "";
    const trimmed = rawUrl.trim();
    if (!trimmed) return "";
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.href;
      }
      return "";
    } catch {
      return "";
    }
  }

  function showToast(message) {
    const region = document.getElementById("toast-region");
    if (!region) return;

    region.innerHTML = "";
    const toast = createEl("div", {
      className: "toast-message",
      text: message,
    });
    region.appendChild(toast);

    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(() => {
      region.innerHTML = "";
    }, 3400);
  }

  function triggerPop(element) {
    if (!element) return;
    element.classList.remove("is-popping");
    void element.offsetWidth;
    element.classList.add("is-popping");
  }

  function createPurchaseControl(item) {
    const validUrl = getValidExternalUrl(item.externalUrl);
    if (validUrl) {
      return createEl("a", {
        className: "btn btn-line-active",
        text: item.linkLabel || "前往 LINE STORE",
        attrs: {
          href: validUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          "aria-label": `${item.linkLabel || "前往 LINE STORE"}：${item.title}（開啟新分頁）`,
        },
      });
    }

    const pendingBtn = createEl("button", {
      className: "btn btn-line-pending",
      text: item.pendingLabel || "連結準備中",
      attrs: {
        type: "button",
        "data-status": "pending",
        "aria-label": `${item.title}外部購買連結準備中`,
      },
    });
    pendingBtn.addEventListener("click", () => {
      showToast(`《${item.title}》外部購買連結準備中，歡迎先點擊圖片預覽完整貼圖！`);
    });
    return pendingBtn;
  }

  /* ------------------------------------------------------------------------
     US1：首頁主視覺與快速定位列渲染
     ------------------------------------------------------------------------ */
  function renderHero() {
    const { hero } = data;
    const badgeEl = document.getElementById("hero-badge");
    const headingEl = document.getElementById("hero-heading");
    const leadEl = document.getElementById("hero-lead");
    const stickerEl = document.getElementById("hero-sticker");
    const pillsContainer = document.getElementById("hero-character-pills");

    if (badgeEl) badgeEl.textContent = hero.badge;
    if (headingEl) {
      if (Array.isArray(hero.headingLines) && hero.headingLines.length) {
        headingEl.innerHTML = "";
        hero.headingLines.forEach((line) => {
          headingEl.appendChild(
            createEl("span", { className: "hero-title-line", text: line })
          );
        });
      } else {
        headingEl.textContent = hero.heading;
      }
    }
    if (leadEl) leadEl.textContent = hero.lead;
    if (stickerEl) stickerEl.textContent = hero.stickerCaption;

    if (pillsContainer) {
      pillsContainer.innerHTML = "";
      data.characters.forEach((char) => {
        const pill = createEl("a", {
          className: "jump-pill",
          attrs: {
            href: `#character-${char.id}`,
            "data-theme": char.themeColor,
          },
        });
        const dot = createEl("span", {
          className: "jump-pill-dot",
          attrs: { "aria-hidden": "true" },
        });
        const label = createEl("span", { text: `${char.name}（${char.roleTag}）` });
        pill.append(dot, label);
        pillsContainer.appendChild(pill);
      });
    }

    initHeroCarousel();
  }

  function initHeroCarousel() {
    const slides = data.hero.slides;
    const panelEl = document.getElementById("hero-panel");
    const viewportEl = document.getElementById("hero-slides-viewport");
    const trackEl = document.getElementById("hero-slides-track");
    const stickerEl = document.getElementById("hero-sticker");
    const dotsEl = document.getElementById("hero-dots");
    const prevBtn = document.getElementById("hero-prev");
    const nextBtn = document.getElementById("hero-next");
    const toggleBtn = document.getElementById("hero-autoplay-toggle");
    if (!Array.isArray(slides) || !slides.length || !trackEl || !dotsEl) return;

    trackEl.innerHTML = "";
    dotsEl.innerHTML = "";

    slides.forEach((slide, index) => {
      const slideEl = createEl("div", {
        className: "hero-slide",
        attrs: {
          role: "tabpanel",
          "aria-roledescription": "slide",
          "aria-label": `第 ${index + 1} 張，共 ${slides.length} 張`,
        },
      });
      const pic = createPicture(
        slide.webp,
        slide.fallback,
        slide.alt,
        slide.width,
        slide.height,
        index === 0
      );
      const img = pic.querySelector ? pic.querySelector("img") : null;
      if (img && slide.objectPosition) {
        img.style.objectPosition = slide.objectPosition;
      }
      slideEl.appendChild(pic);
      trackEl.appendChild(slideEl);

      const dotBtn = createEl("button", {
        className: "carousel-dot",
        attrs: {
          type: "button",
          role: "tab",
          "aria-selected": index === 0 ? "true" : "false",
          "aria-label": `切換至第 ${index + 1} 張主視覺`,
        },
      });
      dotBtn.addEventListener("click", () => {
        goToSlide(index, true);
      });
      dotsEl.appendChild(dotBtn);
    });

    let currentIndex = 0;
    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let userPaused = prefersReducedMotion;
    let hoverOrFocusPaused = false;
    let timerId = null;
    const intervalMs = data.hero.autoplayMs || 4500;

    function updateAutoplayButton() {
      if (!toggleBtn) return;
      toggleBtn.setAttribute("aria-pressed", String(userPaused));
      toggleBtn.setAttribute(
        "aria-label",
        userPaused ? "繼續自動輪播" : "暫停自動輪播"
      );
      toggleBtn.textContent = userPaused ? "播放" : "暫停";
    }

    function stopTimer() {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
    }

    function startTimer() {
      stopTimer();
      if (userPaused || hoverOrFocusPaused || slides.length <= 1) return;
      if (typeof document !== "undefined" && document.hidden) return;
      timerId = window.setInterval(() => {
        goToSlide(currentIndex + 1, false);
      }, intervalMs);
    }

    function goToSlide(targetIndex, resetTimer) {
      currentIndex = (targetIndex + slides.length) % slides.length;
      if (trackEl.style) {
        trackEl.style.transform = `translateX(-${currentIndex * 100}%)`;
      }

      const activeSlide = slides[currentIndex];
      if (stickerEl && activeSlide && activeSlide.caption) {
        stickerEl.textContent = activeSlide.caption;
        triggerPop(stickerEl);
      }

      const dotButtons = Array.from(dotsEl.children || []);
      dotButtons.forEach((btn, idx) => {
        btn.setAttribute("aria-selected", idx === currentIndex ? "true" : "false");
      });

      if (resetTimer) {
        startTimer();
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1, true));
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1, true));
    }
    if (toggleBtn) {
      updateAutoplayButton();
      toggleBtn.addEventListener("click", () => {
        userPaused = !userPaused;
        updateAutoplayButton();
        if (userPaused) {
          stopTimer();
        } else {
          startTimer();
        }
      });
    }

    if (panelEl) {
      panelEl.addEventListener("mouseenter", () => {
        hoverOrFocusPaused = true;
        stopTimer();
      });
      panelEl.addEventListener("mouseleave", () => {
        hoverOrFocusPaused = false;
        startTimer();
      });
      panelEl.addEventListener("focusin", () => {
        hoverOrFocusPaused = true;
        stopTimer();
      });
      panelEl.addEventListener("focusout", () => {
        hoverOrFocusPaused = false;
        startTimer();
      });
      panelEl.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          goToSlide(currentIndex - 1, true);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          goToSlide(currentIndex + 1, true);
        }
      });
    }

    // 行動裝置左右滑動切換
    if (viewportEl) {
      let touchStartX = 0;
      let touchStartY = 0;
      viewportEl.addEventListener(
        "touchstart",
        (event) => {
          if (!event.touches || !event.touches.length) return;
          touchStartX = event.touches[0].clientX;
          touchStartY = event.touches[0].clientY;
        },
        { passive: true }
      );
      viewportEl.addEventListener(
        "touchend",
        (event) => {
          if (!event.changedTouches || !event.changedTouches.length) return;
          const dx = event.changedTouches[0].clientX - touchStartX;
          const dy = event.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            goToSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1, true);
          }
        },
        { passive: true }
      );
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopTimer();
      } else {
        startTimer();
      }
    });

    startTimer();
  }

  /* ------------------------------------------------------------------------
     US1 + US2：三位核心角色獨立舞台與口頭禪切換互動
     ------------------------------------------------------------------------ */
  function handleCharacterQuoteSwitch(charId, bubbleEl, quoteTextEl, counterEl) {
    const char = characterMap.get(charId);
    if (!char || !char.quotes.length) return;

    const currentIndex = quoteIndices.get(charId) || 0;
    const nextIndex = (currentIndex + 1) % char.quotes.length;
    quoteIndices.set(charId, nextIndex);

    quoteTextEl.textContent = char.quotes[nextIndex];
    counterEl.textContent = `經典口頭禪 ${nextIndex + 1} / ${char.quotes.length}`;
    triggerPop(bubbleEl);
  }

  function renderCharacters() {
    const container = document.getElementById("character-list");
    if (!container) return;
    container.innerHTML = "";

    data.characters.forEach((char, index) => {
      const article = createEl("article", {
        className: `character-stage${index % 2 === 1 ? " is-reversed" : ""}`,
        attrs: {
          id: `character-${char.id}`,
          "data-theme": char.themeColor,
          "aria-labelledby": `char-name-${char.id}`,
        },
      });

      // 立繪區（純白畫布融入）
      const visual = createEl("div", { className: "character-visual" });
      const picture = createPicture(
        char.imageWebp,
        char.imageFallback,
        char.imageAlt,
        char.imageWidth,
        char.imageHeight,
        false
      );
      visual.appendChild(picture);

      // 介紹內容區
      const content = createEl("div", { className: "character-content" });

      const headingRow = createEl("div", { className: "character-heading-row" });
      const nameHeading = createEl("h3", {
        className: "character-name",
        text: char.name,
        attrs: { id: `char-name-${char.id}` },
      });
      const rolePill = createEl("span", {
        className: "character-role-pill",
        text: char.roleTag,
      });
      headingRow.append(nameHeading, rolePill);

      const positioning = createEl("p", {
        className: "character-positioning",
        text: char.positioning,
      });

      // 外觀特徵
      const appearanceWrap = createEl("div");
      appearanceWrap.append(
        createEl("h4", { className: "character-block-title", text: "外觀特徵" }),
        createEl("p", { className: "character-appearance", text: char.appearance })
      );

      // 性格核心
      const traitsWrap = createEl("div");
      traitsWrap.appendChild(
        createEl("h4", { className: "character-block-title", text: "性格核心" })
      );
      const traitList = createEl("ul", { className: "trait-list" });
      char.traits.forEach((trait) => {
        const li = createEl("li", { className: "trait-item" });
        const strong = createEl("strong", { text: `${trait.title}：` });
        li.append(strong, document.createTextNode(trait.detail));
        traitList.appendChild(li);
      });
      traitsWrap.appendChild(traitList);

      // 代表動作
      const actionLine = createEl("p", { className: "character-action-line" });
      actionLine.append(
        createEl("strong", { text: "代表動作：" }),
        document.createTextNode(char.signatureAction)
      );

      // 互動口頭禪對話泡泡
      const quoteBox = createEl("div", { className: "quote-box" });
      const bubble = createEl("div", {
        className: "speech-bubble",
        attrs: { "aria-live": "polite" },
      });
      const bubbleMeta = createEl("div", { className: "speech-bubble-meta" });
      const counter = createEl("span", {
        text: `經典口頭禪 1 / ${char.quotes.length}`,
      });
      bubbleMeta.appendChild(counter);

      const quoteText = createEl("p", {
        className: "speech-bubble-text",
        text: char.quotes[0],
      });
      bubble.append(bubbleMeta, quoteText);

      const switchRow = createEl("div", { className: "quote-switch-row" });
      const switchBtn = createEl("button", {
        className: "btn btn-role-quote",
        text: char.quoteButtonLabel || "換一句口頭禪",
        attrs: { type: "button" },
      });
      switchBtn.addEventListener("click", () => {
        handleCharacterQuoteSwitch(char.id, bubble, quoteText, counter);
      });
      switchRow.appendChild(switchBtn);

      quoteBox.append(bubble, switchRow);

      content.append(
        headingRow,
        positioning,
        appearanceWrap,
        traitsWrap,
        actionLine,
        quoteBox
      );

      article.append(visual, content);
      container.appendChild(article);
    });
  }

  /* ------------------------------------------------------------------------
     US2：角色互動關係與今日職場隨機吐槽機
     ------------------------------------------------------------------------ */
  function renderRelationships() {
    const grid = document.getElementById("relationship-grid");
    if (!grid) return;
    grid.innerHTML = "";

    data.relationshipGroups.forEach((group) => {
      const panel = createEl("article", {
        className: "relation-panel",
        attrs: { id: `relation-${group.id}` },
      });

      const head = createEl("div", { className: "relation-panel-head" });
      const chips = createEl("div", { className: "relation-chips" });
      group.involvedCharacterIds.forEach((charId) => {
        const char = characterMap.get(charId);
        if (!char) return;
        chips.appendChild(
          createEl("span", {
            className: "relation-chip",
            text: `${char.name}（${char.roleTag}）`,
            attrs: { "data-theme": char.themeColor },
          })
        );
      });

      const title = createEl("h3", {
        className: "relation-title",
        text: group.title,
      });
      const subtitle = createEl("p", {
        className: "relation-subtitle",
        text: group.subtitle,
      });
      head.append(chips, title, subtitle);

      const list = createEl("ul", { className: "relation-points" });
      group.points.forEach((pt) => {
        const li = createEl("li", { className: "relation-point" });
        li.append(
          createEl("p", { className: "relation-point-label", text: pt.label }),
          createEl("p", { className: "relation-point-desc", text: pt.description })
        );
        list.appendChild(li);
      });

      panel.append(head, list);
      grid.appendChild(panel);
    });
  }

  function initRoastMachine() {
    const triggerBtn = document.getElementById("roast-trigger");
    const outputEl = document.getElementById("roast-output");
    const speakerEl = document.getElementById("roast-speaker");
    const quoteEl = document.getElementById("roast-quote");
    if (!triggerBtn || !outputEl || !speakerEl || !quoteEl) return;

    const pool = [];
    data.characters.forEach((char) => {
      char.quotes.forEach((quote, idx) => {
        pool.push({
          key: `${char.id}-${idx}`,
          speaker: `${char.name}（${char.roleTag}）`,
          themeColor: char.themeColor,
          quote,
        });
      });
    });

    // 預設設為鄙視鴨第一句並同步色票
    const defaultItem = pool.find((item) => item.key === "duck-0") || pool[0];
    if (defaultItem) {
      lastRoastKey = defaultItem.key;
      speakerEl.setAttribute("data-theme", defaultItem.themeColor);
      speakerEl.textContent = defaultItem.speaker;
      quoteEl.textContent = defaultItem.quote;
    }

    triggerBtn.addEventListener("click", () => {
      const candidates = pool.filter((item) => item.key !== lastRoastKey);
      const picked =
        candidates[Math.floor(Math.random() * candidates.length)] || pool[0];
      if (!picked) return;

      lastRoastKey = picked.key;
      speakerEl.setAttribute("data-theme", picked.themeColor);
      speakerEl.textContent = picked.speaker;
      quoteEl.textContent = picked.quote;
      triggerPop(outputEl);
    });
  }

  /* ------------------------------------------------------------------------
     US3：販售商品（LINE 貼圖）與原生 <dialog> 大圖預覽燈箱
     ------------------------------------------------------------------------ */
  function openMerchLightbox(item, triggerEl) {
    const dialog = document.getElementById("merch-lightbox");
    const charEl = document.getElementById("lightbox-character");
    const titleEl = document.getElementById("lightbox-title");
    const priceEl = document.getElementById("lightbox-price");
    const bodyEl = document.getElementById("lightbox-body");
    const descEl = document.getElementById("lightbox-desc");
    const ctaEl = document.getElementById("lightbox-cta");
    if (!dialog || !bodyEl) return;

    lastLightboxTrigger = triggerEl || document.activeElement;

    if (charEl) charEl.textContent = item.characterName;
    if (titleEl) titleEl.textContent = item.title;
    if (priceEl) priceEl.textContent = item.priceLabel;
    if (descEl) {
      descEl.textContent = `${item.description}（創作者：${item.creator}）`;
    }

    bodyEl.innerHTML = "";
    const fullPicture = createPicture(
      item.fullImageWebp,
      item.imageFallback,
      `${item.title}完整貼圖大圖預覽`,
      null,
      null,
      true
    );
    bodyEl.appendChild(fullPicture);
    bodyEl.scrollTop = 0;

    if (ctaEl) {
      ctaEl.innerHTML = "";
      ctaEl.appendChild(createPurchaseControl(item));
    }

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function closeMerchLightbox() {
    const dialog = document.getElementById("merch-lightbox");
    if (!dialog) return;

    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  }

  function initLightboxEvents() {
    const dialog = document.getElementById("merch-lightbox");
    const closeBtn = document.getElementById("lightbox-close");
    if (!dialog) return;

    if (closeBtn) {
      closeBtn.addEventListener("click", closeMerchLightbox);
    }

    // 點擊燈箱外部遮罩區域時關閉
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        closeMerchLightbox();
      }
    });

    // 關閉後還原鍵盤焦點至原觸發按鈕
    dialog.addEventListener("close", () => {
      if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === "function") {
        lastLightboxTrigger.focus();
      }
      lastLightboxTrigger = null;
    });
  }

  function renderMerchandise() {
    const grid = document.getElementById("merch-grid");
    if (!grid) return;
    grid.innerHTML = "";

    data.merchandise.forEach((item) => {
      const char = characterMap.get(item.characterId);
      const themeColor = char ? char.themeColor : "sun";

      const card = createEl("article", {
        className: "merch-card",
        attrs: { "data-theme": themeColor },
      });

      const previewBtn = createEl("button", {
        className: "merch-preview-btn",
        attrs: {
          type: "button",
          "aria-label": `放大檢視《${item.title}》完整貼圖預覽`,
        },
      });
      previewBtn.append(
        createPicture(
          item.cardImageWebp,
          item.imageFallback,
          item.imageAlt,
          item.cardWidth,
          item.cardHeight,
          false
        ),
        createEl("span", {
          className: "merch-zoom-badge",
          text: "點擊放大看全套",
          attrs: { "aria-hidden": "true" },
        })
      );
      previewBtn.addEventListener("click", () => {
        openMerchLightbox(item, previewBtn);
      });

      const body = createEl("div", { className: "merch-body" });

      const metaRow = createEl("div", { className: "merch-meta-row" });
      metaRow.append(
        createEl("span", {
          className: "merch-char-tag",
          text: `${item.characterName}系列`,
        }),
        createEl("span", { className: "merch-price", text: item.priceLabel })
      );

      const title = createEl("h3", {
        className: "merch-title",
        text: item.title,
      });
      const desc = createEl("p", {
        className: "merch-desc",
        text: item.description,
      });

      const actions = createEl("div", { className: "merch-actions" });
      const zoomBtn = createEl("button", {
        className: "btn btn-outline",
        text: "放大預覽完整貼圖",
        attrs: { type: "button" },
      });
      zoomBtn.addEventListener("click", () => {
        openMerchLightbox(item, zoomBtn);
      });

      actions.append(zoomBtn, createPurchaseControl(item));
      body.append(metaRow, title, desc, actions);
      card.append(previewBtn, body);
      grid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     US4：行動版導覽選單與目前區段高亮
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const toggleBtn = document.getElementById("nav-toggle");
    const navEl = document.getElementById("primary-nav");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));

    function setMenuOpen(open) {
      if (!toggleBtn || !navEl) return;
      toggleBtn.setAttribute("aria-expanded", String(open));
      toggleBtn.setAttribute("aria-label", open ? "關閉導覽選單" : "開啟導覽選單");
      navEl.classList.toggle("is-open", open);
    }

    if (toggleBtn && navEl) {
      toggleBtn.addEventListener("click", () => {
        const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
        setMenuOpen(!isOpen);
      });

      navLinks.forEach((link) => {
        link.addEventListener("click", () => {
          setMenuOpen(false);
        });
      });

      document.addEventListener("keydown", (event) => {
        if (
          event.key === "Escape" &&
          toggleBtn.getAttribute("aria-expanded") === "true"
        ) {
          setMenuOpen(false);
          toggleBtn.focus();
        }
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth >= 768) {
          setMenuOpen(false);
        }
      });
    }

    // 區段捲動導覽高亮
    if ("IntersectionObserver" in window && navLinks.length) {
      const sections = navLinks
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle(
                "is-active",
                link.getAttribute("href") === id
              );
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );

      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     啟動應用程式
     ------------------------------------------------------------------------ */
  renderHero();
  renderCharacters();
  renderRelationships();
  initRoastMachine();
  renderMerchandise();
  initLightboxEvents();
  initNavigation();
})();
