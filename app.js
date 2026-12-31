/* ==========================================================================
   EcomFriendly Landing Page Clone — Interactive Behavior
   ========================================================================== */

(function () {
  "use strict";

  const SPOTLIGHT_TOOLS = [
    {
      name: "AutoLister AI",
      badge: "MEESHO · NEW · MOST POWERFUL",
      badgeColor: "#B5710A",
      badgeBg: "#FFF3DE",
      icon: "⭐",
      sublabel: "AI bulk listing tool",
      tagline: "Your whole Meesho catalog, built by AI",
      desc: "Our flagship tool. Upload product photos + the official Meesho template — AI writes every title, description, keyword, attribute, even HSN & GST — and exports an upload-ready catalog. Bulk listings with zero manual work.",
      bullets: [
        "Flagship vision AI fills full 46-column templates",
        "You do nothing — titles, attributes, HSN & GST auto-filled",
        "Watch it fill live, then download ready-to-upload"
      ],
      ctaLabel: "Try AutoLister →",
      ctaHref: "https://ecomfriendly.com/autolister",
      url: "autolister.ai / catalog",
      steps: ["Upload photos", "AI writes listings", "Download Excel"],
      thumbs: ["🥻", "👗", "💍"],
      progressLabel: "Vision AI: photos → full listings",
      headers: ["Title", "Category", "HSN", "Price"],
      rows: [
        ["Banarasi Silk Saree", "Sarees › Silk", "5007", "₹2,199"],
        ["Cotton Kurta Set", "Kurtis", "6204", "₹649"],
        ["Kundan Jhumka", "Jewellery", "7117", "₹399"]
      ],
      chips: ["HSN + GST filled for you", "Titles & keywords written"],
      footText: "Catalog ready to upload",
      footTime: "2.1s",
      footBtn: "Download Excel →"
    },
    {
      name: "Meesho Label Cropper",
      badge: "MEESHO · 100% FREE",
      badgeColor: "#15803D",
      badgeBg: "#DCFCE7",
      icon: "✂️",
      sublabel: "Browser PDF tool",
      tagline: "Print-ready 4×6 thermal or A4 labels in seconds",
      desc: "Drop multiple Meesho dispatch PDFs, automatically strip tax invoices, group and sort by SKU or courier partner, and export crisp print-ready labels — all locally in your browser.",
      bullets: [
        "Batch crop unlimited dispatch PDFs at once",
        "Sort by SKU, courier, or order ID automatically",
        "100% local processing — files never leave your PC"
      ],
      ctaLabel: "Use Free Tool →",
      ctaHref: "https://ecomfriendly.com/meesho-label-cropper",
      url: "ecomfriendly.com / meesho-label-cropper",
      steps: ["Drop PDFs", "Auto-crop & sort", "Print 4×6 / A4"],
      thumbs: ["📄", "✂️", "🏷️"],
      progressLabel: "Processing 48 dispatch labels locally",
      headers: ["SKU", "Courier", "Qty", "Layout"],
      rows: [
        ["KR-BLUE-M", "Valmo", "14", "4×6 Thermal"],
        ["SR-RED-FREE", "Delhivery", "22", "4×6 Thermal"],
        ["JW-GLD-01", "Xpressbees", "12", "4 per A4"]
      ],
      chips: ["Invoices stripped", "Zero server upload"],
      footText: "48 labels ready to print",
      footTime: "1.4s",
      footBtn: "Download PDF →"
    },
    {
      name: "Meesho Profit Calculator",
      badge: "MEESHO · 100% FREE",
      badgeColor: "#15803D",
      badgeBg: "#DCFCE7",
      icon: "📊",
      sublabel: "P&L sheet analyzer",
      tagline: "Know exactly where you make & lose money",
      desc: "Upload your official Meesho payment sheet to get instant order-wise, SKU-wise and date-wise profit & loss breakdowns with RTO impact and Excel export.",
      bullets: [
        "Order-, SKU- and date-wise net profit reports",
        "Highlights high-return SKUs draining your margin",
        "Private browser processing with one-click Excel export"
      ],
      ctaLabel: "Use Free Tool →",
      ctaHref: "https://ecomfriendly.com/tools/pnl",
      url: "ecomfriendly.com / tools / pnl",
      steps: ["Upload sheet", "Add SKU cost", "View real P&L"],
      thumbs: ["📑", "📈", "💰"],
      progressLabel: "Reconciling 1,240 payment rows",
      headers: ["SKU", "Orders", "RTO %", "Net Profit"],
      rows: [
        ["KR-MINT-L", "312", "6.2%", "+₹18,420"],
        ["TOP-BLK-S", "184", "19.8%", "-₹2,140"],
        ["SR-GOLD-09", "96", "4.1%", "+₹11,900"]
      ],
      chips: ["Fee reconciliation", "Excel export ready"],
      footText: "Margin report generated",
      footTime: "0.9s",
      footBtn: "Export XLSX →"
    },
    {
      name: "Meesho Listing Automation Tool",
      badge: "MEESHO · CHROME EXTENSION",
      badgeColor: "#B5710A",
      badgeBg: "#FFF3DE",
      icon: "🚀",
      sublabel: "Supplier panel extension",
      tagline: "Unlimited images + listing automation",
      desc: "One Chrome extension that creates shipping-fee-optimised product images and autofills Meesho Supplier Panel listings directly inside your browser tabs.",
      bullets: [
        "Generates lower-shipping-slab image variations",
        "Captures listing defaults once and refills across tabs",
        "Starts with 10 free demo tokens to test first"
      ],
      ctaLabel: "Try Free →",
      ctaHref: "https://chromewebstore.google.com/detail/eajimcemkfgaadbhjbkkifilggooepcc",
      url: "supplier.meesho.com / panel",
      steps: ["Capture profile", "Optimize images", "Autofill tabs"],
      thumbs: ["🖼️", "⚡", "✅"],
      progressLabel: "Autofilling 12 open catalog tabs",
      headers: ["Tab", "Variant", "Shipping", "Status"],
      rows: [
        ["Tab #1", "Maroon · M", "₹41 slab", "Filled ✓"],
        ["Tab #2", "Navy · L", "₹41 slab", "Filled ✓"],
        ["Tab #3", "Olive · XL", "₹41 slab", "Filled ✓"]
      ],
      chips: ["Reusable presets", "Works inside Chrome"],
      footText: "12 listings autofilled",
      footTime: "4.8s",
      footBtn: "Review & Submit →"
    },
    {
      name: "Meesho Seller Lens",
      badge: "MEESHO · RESEARCH EXTENSION",
      badgeColor: "#B5710A",
      badgeBg: "#FFF3DE",
      icon: "🔍",
      sublabel: "Competitor tracker",
      tagline: "Competitor research on any Meesho page",
      desc: "See real shipping charges, demand signals, ranking keywords and competitor price movements overlaid right while you browse Meesho product listings.",
      bullets: [
        "Real estimated shipping slab on every product page",
        "Track competitor price drops and stock signals",
        "Extract high-converting keywords in one click"
      ],
      ctaLabel: "View Plans →",
      ctaHref: "https://ecomfriendly.com/listings/seller-lens",
      url: "meesho.com / search?q=kurta",
      steps: ["Browse listing", "Read signals", "Price smarter"],
      thumbs: ["🔎", "📉", "🏆"],
      progressLabel: "Scanning top 20 ranking competitors",
      headers: ["Seller", "Price", "Ship Est.", "Demand"],
      rows: [
        ["TrendyWear", "₹299", "₹49", "High 🔥"],
        ["JaipurCottons", "₹319", "₹41", "Very High"],
        ["KritiStyle", "₹349", "₹54", "Medium"]
      ],
      chips: ["Live overlay", "Keyword insights"],
      footText: "Research snapshot ready",
      footTime: "0.7s",
      footBtn: "Copy Keywords →"
    },
    {
      name: "Meesho Price Manager",
      badge: "MEESHO · 100% FREE",
      badgeColor: "#15803D",
      badgeBg: "#DCFCE7",
      icon: "🏷️",
      sublabel: "Bulk pricing updater",
      tagline: "Bulk update prices across catalogs in 60 seconds",
      desc: "Scan every catalog, edit MSP per variant inline, preview margin changes, and generate a clean Meesho-ready upload .xlsx file in a single click.",
      bullets: [
        "Edit hundreds of variant prices in one fast table",
        "Zero manual formula errors or formatting breaks",
        "100% free today with regular new features"
      ],
      ctaLabel: "Use Free Tool →",
      ctaHref: "https://ecomfriendly.com/meesho-price-manager",
      url: "ecomfriendly.com / price-manager",
      steps: ["Scan catalog", "Adjust MSP", "Export .xlsx"],
      thumbs: ["📋", "🏷️", "📤"],
      progressLabel: "Updating 86 variant prices",
      headers: ["Catalog", "Old MSP", "New MSP", "Delta"],
      rows: [
        ["Anarkali Set", "₹599", "₹569", "-5.0%"],
        ["Palazzo Combo", "₹420", "₹439", "+4.5%"],
        ["Dupatta Pack", "₹299", "₹279", "-6.7%"]
      ],
      chips: ["Variant-level edits", "Upload-ready sheet"],
      footText: "Price sheet exported",
      footTime: "1.2s",
      footBtn: "Download XLSX →"
    },
    {
      name: "Flipkart Label Cropper",
      badge: "FLIPKART · 100% FREE",
      badgeColor: "#1D4ED8",
      badgeBg: "#DBEAFE",
      icon: "📦",
      sublabel: "Dispatch PDF splitter",
      tagline: "Crop labels, split invoices & get a pick-list",
      desc: "Upload your Flipkart invoice_labels PDF to receive a crisp label PDF, a separate invoice PDF, and an instant pick-list summary grouped by courier.",
      bullets: [
        "Splits shipping labels and customer invoices cleanly",
        "Auto-generates SKU pick-list summary for packing",
        "Completely browser-based — fast and private"
      ],
      ctaLabel: "Use Free Tool →",
      ctaHref: "https://ecomfriendly.com/flipkart-label-cropper",
      url: "ecomfriendly.com / flipkart-label-cropper",
      steps: ["Upload PDF", "Split & sort", "Print & pack"],
      thumbs: ["📦", "🧾", "📋"],
      progressLabel: "Separating 64 Flipkart orders",
      headers: ["Output", "Pages", "Courier", "Status"],
      rows: [
        ["Labels.pdf", "64", "Ekart", "Ready ✓"],
        ["Invoices.pdf", "64", "All", "Ready ✓"],
        ["PickList.pdf", "2", "By SKU", "Ready ✓"]
      ],
      chips: ["Ekart sorted", "Pick-list included"],
      footText: "3 print files ready",
      footTime: "1.6s",
      footBtn: "Download ZIP →"
    },
    {
      name: "Flipkart Listing Automation",
      badge: "FLIPKART · CHROME EXTENSION",
      badgeColor: "#1D4ED8",
      badgeBg: "#DBEAFE",
      icon: "⚡",
      sublabel: "Seller Hub extension",
      tagline: "Stop listing products one by one",
      desc: "Capture product details once and use bulk mode to accurately fill listing attributes across multiple open tabs inside the Flipkart Seller Hub.",
      bullets: [
        "Save reusable category templates inside Chrome",
        "Fill dozens of Seller Hub tabs in minutes",
        "Built to cut repetitive copy-paste errors"
      ],
      ctaLabel: "View Plans →",
      ctaHref: "https://ecomfriendly.com/listings/flipkart-automation",
      url: "seller.flipkart.com / listings",
      steps: ["Capture once", "Select tabs", "Bulk autofill"],
      thumbs: ["🗂️", "⚡", "🎯"],
      progressLabel: "Filling attributes across 9 tabs",
      headers: ["FSN Batch", "Category", "Fields", "Status"],
      rows: [
        ["Batch A", "Kurtis", "28 / 28", "Done ✓"],
        ["Batch B", "T-Shirts", "24 / 24", "Done ✓"],
        ["Batch C", "Sarees", "31 / 31", "Done ✓"]
      ],
      chips: ["Multi-tab bulk mode", "Fewer rejections"],
      footText: "All tabs filled cleanly",
      footTime: "3.3s",
      footBtn: "Submit Listings →"
    }
  ];

  const FAQS = [
    {
      q: "Are EcomFriendly tools free?",
      a: "Several are 100% free — the Meesho & Flipkart Label Croppers, the Profit Calculator and the AI Listing Generator all run right in your browser. No credit card, no trial that quietly charges you later. Premium tools like the Meesho Listing Automation Tool, Seller Lens and Flipkart Automation are paid Chrome extensions."
    },
    {
      q: "Which marketplaces do you support?",
      a: "Meesho and Flipkart today, with tools built specifically for each. Amazon seller tools are coming soon."
    },
    {
      q: "How do payments work?",
      a: "Payments are handled securely by Razorpay — pay by UPI, debit/credit card or net banking. It takes a minute and your access unlocks instantly."
    },
    {
      q: "What do I get right after I pay for a paid tool?",
      a: "Instantly, in your dashboard: your license key (or, for the Meesho Listing Automation Tool, activation straight onto your account) plus a one-click link to install that tool's Chrome extension. No waiting, no manual approval."
    },
    {
      q: "Do I need to install anything to use the free tools?",
      a: "No. The free Label Croppers, Profit Calculator and AI Listing Generator work in your browser — and the croppers and Profit Calculator don't even need a login."
    },
    {
      q: "Is my data safe?",
      a: "Yes. The free tools process your files entirely inside your browser — your labels, payment sheets and data never leave your device or get uploaded to any server."
    },
    {
      q: "How does the AI Listing Generator's free limit work?",
      a: "You get 5 free listing generations per day on your account. Upload a product photo and it writes the title, description and attributes for Meesho or Flipkart."
    },
    {
      q: "What happens when my paid plan expires?",
      a: "It simply expires — there is no automatic renewal or surprise charge. You can renew whenever you like, and any unused demo tokens stay on your account."
    },
    {
      q: "How do I get help if I'm stuck?",
      a: "Message us on WhatsApp — we usually reply within 2 hours on working days and can help with setup, activation or any issue."
    }
  ];

  // ---------------- Theme & Darkness Control ----------------
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeMoreBtn = document.getElementById("themeMoreBtn");
  const themePopover = document.getElementById("themePopover");
  const darkLevelRange = document.getElementById("darkLevelRange");
  const darkLevelValue = document.getElementById("darkLevelValue");
  const presetBtns = Array.from(document.querySelectorAll(".theme-control__preset"));

  function syncThemeUI() {
    const isDark = root.classList.contains("dark");
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", isDark ? "Turn off night mode" : "Turn on night mode");
    themeToggle.setAttribute("title", isDark ? "Turn off night mode" : "Turn on night mode");
    themeMoreBtn.hidden = !isDark;
    if (!isDark) {
      themePopover.hidden = true;
      themeMoreBtn.setAttribute("aria-expanded", "false");
    }
  }

  function applyDarkLevel(val) {
    const level = Math.max(0, Math.min(100, parseInt(val, 10) || 0));
    root.style.setProperty("--dark-amt", level + "%");
    root.style.setProperty("--dark-ratio", String(level / 100));
    darkLevelRange.value = String(level);
    darkLevelValue.textContent = level + "%";
    presetBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(Number(btn.dataset.level) === level));
    });
    try {
      localStorage.setItem("ecomfriendly_dark_level", String(level));
    } catch (_) {}
  }

  const initialLevel = (() => {
    try {
      const saved = parseInt(localStorage.getItem("ecomfriendly_dark_level"), 10);
      return Number.isNaN(saved) ? 55 : saved;
    } catch (_) {
      return 55;
    }
  })();
  applyDarkLevel(initialLevel);
  syncThemeUI();

  themeToggle.addEventListener("click", () => {
    const nextDark = !root.classList.contains("dark");
    root.classList.toggle("dark", nextDark);
    root.style.colorScheme = nextDark ? "dark" : "light";
    try {
      localStorage.setItem("ecomfriendly_theme", nextDark ? "dark" : "light");
    } catch (_) {}
    syncThemeUI();
  });

  themeMoreBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = themePopover.hidden;
    themePopover.hidden = !open;
    themeMoreBtn.setAttribute("aria-expanded", String(open));
  });

  darkLevelRange.addEventListener("input", (e) => {
    applyDarkLevel(e.target.value);
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyDarkLevel(btn.dataset.level);
    });
  });

  // ---------------- Desktop Dropdowns ----------------
  const dropdowns = Array.from(document.querySelectorAll(".nav-dropdown"));

  function closeAllDropdowns(except) {
    dropdowns.forEach((dd) => {
      if (dd === except) return;
      const btn = dd.querySelector(".nav-dd-btn");
      const panel = dd.querySelector(".nav-dd-panel");
      if (btn && panel) {
        btn.setAttribute("aria-expanded", "false");
        panel.hidden = true;
      }
    });
  }

  dropdowns.forEach((dd) => {
    const btn = dd.querySelector(".nav-dd-btn");
    const panel = dd.querySelector(".nav-dd-panel");
    if (!btn || !panel) return;

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = panel.hidden;
      closeAllDropdowns(willOpen ? dd : null);
      panel.hidden = !willOpen;
      btn.setAttribute("aria-expanded", String(willOpen));
    });

    dd.addEventListener("mouseenter", () => {
      if (window.innerWidth >= 1280) {
        closeAllDropdowns(dd);
        panel.hidden = false;
        btn.setAttribute("aria-expanded", "true");
      }
    });

    dd.addEventListener("mouseleave", () => {
      if (window.innerWidth >= 1280) {
        panel.hidden = true;
        btn.setAttribute("aria-expanded", "false");
      }
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-dropdown")) {
      closeAllDropdowns(null);
    }
    if (!e.target.closest("#themeControl")) {
      themePopover.hidden = true;
      themeMoreBtn.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllDropdowns(null);
      themePopover.hidden = true;
      themeMoreBtn.setAttribute("aria-expanded", "false");
    }
  });

  // ---------------- Mobile Menu ----------------
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobile-navigation");

  mobileMenuBtn.addEventListener("click", () => {
    const open = mobileNav.hidden;
    mobileNav.hidden = !open;
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    mobileMenuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileMenuBtn.setAttribute("aria-label", "Open navigation menu");
    });
  });

  // ---------------- Stats Count-Up ----------------
  const statEls = Array.from(document.querySelectorAll(".stat-value[data-count]"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function formatStat(val, decimals, suffix) {
    const formatted = decimals
      ? val.toFixed(decimals)
      : Math.round(val).toLocaleString("en-IN");
    return formatted + (suffix || "");
  }

  function animateStat(el) {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    if (reducedMotion) {
      el.textContent = formatStat(target, decimals, suffix);
      return;
    }
    const duration = 1100;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = formatStat(target * eased, decimals, suffix);
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }
    requestAnimationFrame(tick);
  }

  if ("IntersectionObserver" in window && statEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateStat(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    statEls.forEach((el) => observer.observe(el));
  }

  // ---------------- Spotlight Carousel ----------------
  const spotlightCard = document.getElementById("spotlightCard");
  const spotlightCopy = document.getElementById("spotlightCopy");
  const spotlightPreview = document.getElementById("spotlightPreview");
  const spotlightDots = document.getElementById("spotlightDots");
  const spotlightPrev = document.getElementById("spotlightPrev");
  const spotlightNext = document.getElementById("spotlightNext");

  let activeIndex = 0;
  let autoplayTimer = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderDots() {
    spotlightDots.innerHTML = SPOTLIGHT_TOOLS.map(
      (tool, idx) => `
      <button
        type="button"
        class="spotlight-dot-btn"
        role="tab"
        aria-selected="${idx === activeIndex}"
        aria-label="Show ${escapeHtml(tool.name)}"
        data-index="${idx}"
      >
        <span class="spotlight-dot" aria-hidden="true"></span>
      </button>`
    ).join("");

    spotlightDots.querySelectorAll(".spotlight-dot-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        goToSlide(Number(btn.dataset.index));
      });
    });
  }

  function restartFade(el) {
    el.classList.remove("fade-up");
    void el.offsetWidth;
    el.classList.add("fade-up");
  }

  function renderSlide(idx) {
    const tool = SPOTLIGHT_TOOLS[idx];
    spotlightCopy.innerHTML = `
      <span class="sp-tag" style="color:${tool.badgeColor};background:${tool.badgeBg}">${escapeHtml(tool.badge)}</span>
      <div class="sp-head">
        <div class="sp-icon" aria-hidden="true">${tool.icon}</div>
        <div>
          <h3 class="sp-title">${escapeHtml(tool.name)}</h3>
          <p class="sp-sublabel">${escapeHtml(tool.sublabel)}</p>
        </div>
      </div>
      <p class="sp-tagline">${escapeHtml(tool.tagline)}</p>
      <p class="sp-desc">${escapeHtml(tool.desc)}</p>
      <div class="sp-bullets">
        ${tool.bullets
          .map(
            (b) => `<div class="sp-bullet"><span class="sp-dot" aria-hidden="true"></span>${escapeHtml(b)}</div>`
          )
          .join("")}
      </div>
      <a class="sp-cta" href="${escapeHtml(tool.ctaHref)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(tool.ctaLabel.replace(" →", ""))}: ${escapeHtml(tool.name)}">${escapeHtml(tool.ctaLabel)}</a>
    `;

    const stepsHtml = tool.steps
      .map(
        (step, sIdx) => `
        <span class="mock-step-pill">
          <span class="mock-step-num">${sIdx + 1}</span>
          <span class="mock-step-text">${escapeHtml(step)}</span>
        </span>
        ${sIdx < tool.steps.length - 1 ? '<span class="mock-step-arrow" aria-hidden="true">→</span>' : ""}`
      )
      .join("");

    const thumbsHtml = tool.thumbs
      .map(
        (em) => `<div class="mock-thumb" aria-hidden="true">${em}<span class="mock-tick">✓</span></div>`
      )
      .join("");

    const headersHtml = `<div class="mock-table-row">${tool.headers
      .map((h) => `<div class="mock-th">${escapeHtml(h)}</div>`)
      .join("")}</div>`;

    const rowsHtml = tool.rows
      .map(
        (row) => `<div class="mock-table-row">${row
          .map(
            (cell, cIdx) =>
              `<div class="mock-td${cIdx === 0 ? " mock-td--strong" : ""}">${escapeHtml(cell)}</div>`
          )
          .join("")}</div>`
      )
      .join("");

    const chipsHtml = tool.chips
      .map(
        (chip, cIdx) =>
          `<span class="mock-chip${cIdx === 1 ? " mock-chip--neutral" : ""}">${escapeHtml(chip)}</span>`
      )
      .join("");

    spotlightPreview.innerHTML = `
      <div class="mock-window">
        <div class="mock-chrome">
          <span class="mock-dot mock-dot--r" aria-hidden="true"></span>
          <span class="mock-dot mock-dot--y" aria-hidden="true"></span>
          <span class="mock-dot mock-dot--g" aria-hidden="true"></span>
          <span class="mock-url">${escapeHtml(tool.url)}</span>
        </div>
        <div class="mock-body">
          <div class="mock-steps">${stepsHtml}</div>
          <div class="mock-thumbs">
            ${thumbsHtml}
            <div class="mock-prog-wrap">
              <div class="mock-prog-label">${escapeHtml(tool.progressLabel)}</div>
              <div class="mock-prog-track"><div class="mock-prog-fill"></div></div>
            </div>
          </div>
          <div class="mock-table">${headersHtml}${rowsHtml}</div>
          <div class="mock-chips">${chipsHtml}</div>
        </div>
        <div class="mock-foot">
          <span class="mock-foot-check" aria-hidden="true">✓</span>
          <span class="mock-foot-text">${escapeHtml(tool.footText)}<span class="mock-foot-time"> · ${escapeHtml(tool.footTime)}</span></span>
          <span class="mock-foot-btn">${escapeHtml(tool.footBtn)}</span>
        </div>
      </div>
    `;

    restartFade(spotlightCopy);
    restartFade(spotlightPreview);

    spotlightDots.querySelectorAll(".spotlight-dot-btn").forEach((btn, i) => {
      btn.setAttribute("aria-selected", String(i === idx));
    });
  }

  function goToSlide(idx) {
    activeIndex = (idx + SPOTLIGHT_TOOLS.length) % SPOTLIGHT_TOOLS.length;
    renderSlide(activeIndex);
  }

  function startAutoplay() {
    if (reducedMotion) return;
    stopAutoplay();
    autoplayTimer = setInterval(() => goToSlide(activeIndex + 1), 6500);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  renderDots();
  renderSlide(0);
  startAutoplay();

  spotlightPrev.addEventListener("click", () => {
    goToSlide(activeIndex - 1);
    startAutoplay();
  });

  spotlightNext.addEventListener("click", () => {
    goToSlide(activeIndex + 1);
    startAutoplay();
  });

  spotlightCard.addEventListener("mouseenter", stopAutoplay);
  spotlightCard.addEventListener("mouseleave", startAutoplay);
  spotlightCard.addEventListener("focusin", stopAutoplay);
  spotlightCard.addEventListener("focusout", startAutoplay);

  spotlightCard.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      goToSlide(activeIndex - 1);
    } else if (e.key === "ArrowRight") {
      goToSlide(activeIndex + 1);
    }
  });

  // ---------------- FAQ Accordion ----------------
  const faqList = document.getElementById("faqList");

  faqList.innerHTML = FAQS.map(
    (item, idx) => `
    <div class="faq-item">
      <button
        type="button"
        class="faq-q"
        aria-expanded="${idx === 0 ? "true" : "false"}"
        aria-controls="faq-panel-${idx}"
        id="faq-trigger-${idx}"
      >
        <span class="faq-q-text">${escapeHtml(item.q)}</span>
        <span class="faq-icon" aria-hidden="true">${idx === 0 ? "−" : "+"}</span>
      </button>
      <div
        class="faq-a"
        id="faq-panel-${idx}"
        role="region"
        aria-labelledby="faq-trigger-${idx}"
        ${idx === 0 ? "" : "hidden"}
      >
        ${escapeHtml(item.a)}
      </div>
    </div>`
  ).join("");

  faqList.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panelId = btn.getAttribute("aria-controls");
      const panel = document.getElementById(panelId);
      const icon = btn.querySelector(".faq-icon");
      btn.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
      icon.textContent = expanded ? "+" : "−";
    });
  });
})();
