
/* ==========================================
   AETHER LIVE UTILITY
   Complete Main JavaScript
   ========================================== */

"use strict";

let currentLang = "km";
let currentRates = null;
let rateBase = "";
let rateLoading = false;
let qrScanner = null;
let scannerRunning = false;
let randomTimer = null;
let metalPrices = {};
let metalLoading = false;

const $ = (id) => document.getElementById(id);

function setText(id, value) {
  const el = $(id);
  if (el) el.textContent = value;
}

function showToast(message) {
  const toast = $("toast");
  const msg = $("toast-msg");
  if (!toast) {
    alert(message);
    return;
  }
  if (msg) msg.textContent = message;
  toast.classList.remove("translate-y-24", "opacity-0");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.add("translate-y-24", "opacity-0");
  }, 2200);
}

function copyText(text) {
  if (!text) return;
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => showToast("Copied successfully!"))
      .catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const area = document.createElement("textarea");
  area.value = text;
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  try {
    document.execCommand("copy");
    showToast("Copied successfully!");
  } catch {
    alert("Copy failed. Please copy manually.");
  }
  area.remove();
}

// ==========================================
// 1. NAVIGATION
// ==========================================

function openTool(toolId) {
  const home = $("home-menu");
  const back = $("tool-back-bar");
  const target = $("tab-" + toolId);

  document.querySelectorAll(".tab-content").forEach(el => {
    el.classList.add("hidden");
  });

  if (home) home.classList.add("hidden");

  if (!target) {
    console.error("Tool not found:", toolId);
    showToast("Tool not found");
    return;
  }

  target.classList.remove("hidden");
  if (back) back.classList.remove("hidden");

  window.scrollTo({ top: 0, behavior: "smooth" });

  if (toolId === "fonts") generateFancyText();
  if (toolId === "zodiac") renderZodiacGrid();
  if (toolId === "currency") convertCurrency();
  if (toolId === "metals") fetchMetalPrices();
  if (toolId === "qr") generateQR();
  if (toolId === "random") updateRandomCount();
}

function goHome() {
  document.querySelectorAll(".tab-content").forEach(el => {
    el.classList.add("hidden");
  });

  if ($("home-menu")) $("home-menu").classList.remove("hidden");
  if ($("tool-back-bar")) $("tool-back-bar").classList.add("hidden");

  stopScanner();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleTheme() {
  const html = document.documentElement;
  const isDark = !html.classList.contains("dark");

  html.classList.toggle("dark", isDark);
  document.body.classList.toggle("light-theme", !isDark);

  localStorage.setItem("aether-theme", isDark ? "dark" : "light");

  const icon = $("theme-icon");
  if (icon) {
    icon.setAttribute("data-lucide", isDark ? "moon" : "sun");
    if (window.lucide) window.lucide.createIcons();
  }
}

function toggleLanguage() {
  currentLang = currentLang === "km" ? "en" : "km";
  document.documentElement.lang = currentLang;
  const button = $("btn-lang");
  if (button) button.textContent = currentLang === "km" ? "EN" : "KM";

  document.querySelectorAll("[data-km][data-en]").forEach(el => {
    el.textContent = currentLang === "km"
      ? el.dataset.km
      : el.dataset.en;
  });

  document.querySelectorAll("[data-placeholder-km][data-placeholder-en]")
    .forEach(el => {
      el.placeholder = currentLang === "km"
        ? el.dataset.placeholderKm
        : el.dataset.placeholderEn;
    });
}

// ==========================================
// 2. VIDEO LINK CHECKER
// ==========================================

function processVideoLink() {
  const input = $("video-url");
  const result = $("video-result");
  const title = $("video-title");

  if (!input || !result || !title) return;

  const value = input.value.trim();

  if (!value) {
    showToast("Please enter a video URL.");
    return;
  }

  let url;
  try {
    url = new URL(value);
  } catch {
    showToast("Invalid URL.");
    return;
  }

  if (!["http:", "https:"].includes(url.protocol)) {
    showToast("Only HTTP and HTTPS links are supported.");
    return;
  }

  title.textContent = "Link checked: " + url.hostname;
  result.classList.remove("hidden");
  showToast("Link format is valid.");
}

function simulateDownload(format = "MP4") {
  processVideoLink();
  showToast(
    format + " download needs a compatible video service/API. This app does not download videos yet."
  );
}

// ==========================================
// 3. FANCY FONTS
// ==========================================

const fancyMaps = {
  bold: {
    a:"𝗮",b:"𝗯",c:"𝗰",d:"𝗱",e:"𝗲",f:"𝗳",g:"𝗴",
    h:"𝗵",i:"𝗶",j:"𝗷",k:"𝗸",l:"𝗹",m:"𝗺",n:"𝗻",
    o:"𝗼",p:"𝗽",q:"𝗾",r:"𝗿",s:"𝘀",t:"𝘁",u:"𝘂",
    v:"𝘃",w:"𝘄",x:"𝘅",y:"𝘆",z:"𝘇"
  },
  italic: {
    a:"𝘢",b:"𝘣",c:"𝘤",d:"𝘥",e:"𝘦",f:"𝘧",g:"𝘨",
    h:"𝘩",i:"𝘪",j:"𝘫",k:"𝘬",l:"𝘭",m:"𝘮",n:"𝘯",
    o:"𝘰",p:"𝘱",q:"𝘲",r:"𝘳",s:"𝘴",t:"𝘵",u:"𝘶",
    v:"𝘷",w:"𝘸",x:"𝘹",y:"𝘺",z:"𝘻"
  },
  script: {
    a:"𝒶",b:"𝒷",c:"𝒸",d:"𝒹",e:"ℯ",f:"𝒻",g:"ℊ",
    h:"𝒽",i:"𝒾",j:"𝒿",k:"𝓀",l:"𝓁",m:"𝓂",n:"𝓃",
    o:"ℴ",p:"𝓅",q:"𝓆",r:"𝓇",s:"𝓈",t:"𝓉",u:"𝓊",
    v:"𝓋",w:"𝓌",x:"𝓍",y:"𝓎",z:"𝓏"
  }
};

const upperMaps = {
  bold: "𝗔𝗕𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭",
  italic: "𝘈𝘉𝘊𝘋𝘌𝘍𝘎𝘏𝘐𝘑𝘒𝘓𝘔𝘕𝘖𝘗𝘘𝘙𝘚𝘛𝘜𝘝𝘞𝘟𝘠𝘡",
  script: "𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵"
};

function transformFancy(text, map, upper) {
  return [...text].map(char => {
    const lower = char.toLowerCase();
    const index = "abcdefghijklmnopqrstuvwxyz".indexOf(lower);
    if (index < 0) return char;
    return char === lower
      ? (map[lower] || char)
      : [...upper][index] || char;
  }).join("");
}

function generateFancyText() {
  const input = $("fancy-input");
  const output = $("fancy-outputs");
  if (!input || !output) return;

  const text = input.value;
  output.replaceChildren();

  if (!text.trim()) return;

  Object.entries(fancyMaps).forEach(([name, map]) => {
    const converted = transformFancy(text, map, upperMaps[name]);

    const card = document.createElement("div");
    card.className =
      "p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900";

    const heading = document.createElement("div");
    heading.className = "text-xs font-bold text-violet-500 mb-2";
    heading.textContent = name.toUpperCase();

    const preview = document.createElement("p");
    preview.className = "text-base font-bold break-all mb-3";
    preview.textContent = converted;

    const button = document.createElement("button");
    button.type = "button";
    button.className =
      "px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-semibold";
    button.textContent = "Copy";
    button.addEventListener("click", () => copyText(converted));

    card.append(heading, preview, button);
    output.appendChild(card);
  });
}

// ==========================================
// 4. ZODIAC & AGE CALCULATOR
// ==========================================

const zodiacSigns = [
  ["Capricorn","♑","Dec 22 - Jan 19","Discipline and responsibility","Brown","8",12,22,1,19],
  ["Aquarius","♒","Jan 20 - Feb 18","Independent and creative","Blue","4",1,20,2,18],
  ["Pisces","♓","Feb 19 - Mar 20","Kind and imaginative","Sea Green","7",2,19,3,20],
  ["Aries","♈","Mar 21 - Apr 19","Brave and energetic","Red","9",3,21,4,19],
  ["Taurus","♉","Apr 20 - May 20","Patient and reliable","Green","6",4,20,5,20],
  ["Gemini","♊","May 21 - Jun 20","Curious and adaptable","Yellow","5",5,21,6,20],
  ["Cancer","♋","Jun 21 - Jul 22","Caring and intuitive","Silver","2",6,21,7,22],
  ["Leo","♌","Jul 23 - Aug 22","Confident and generous","Gold","1",7,23,8,22],
  ["Virgo","♍","Aug 23 - Sep 22","Practical and thoughtful","Navy","5",8,23,9,22],
  ["Libra","♎","Sep 23 - Oct 22","Fair and harmonious","Pink","6",9,23,10,22],
  ["Scorpio","♏","Oct 23 - Nov 21","Focused and passionate","Black","8",10,23,11,21],
  ["Sagittarius","♐","Nov 22 - Dec 21","Optimistic and adventurous","Purple","3",11,22,12,21]
];

function getZodiac(month, day) {
  for (const sign of zodiacSigns) {
    const [, , , , , , sm, sd, em, ed] = sign;
    if (
      (month === sm && day >= sd) ||
      (month === em && day <= ed)
    ) return sign;
  }
  return zodiacSigns[0];
}

function showZodiac(sign) {
  if (!sign) return;
  setText("z-name", sign[1] + " " + sign[0]);
  setText("z-date", sign[2]);
  setText("z-desc", sign[3]);
  setText("z-color", sign[4]);
  setText("z-number", sign[5]);
}

function renderZodiacGrid() {
  const grid = $("zodiac-grid");
  if (!grid || grid.dataset.ready === "yes") return;

  zodiacSigns.forEach(sign => {
    const button = document.createElement("button");
    button.type = "button";
    button.className =
      "p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-center hover:border-indigo-500 transition";

    const symbol = document.createElement("div");
    symbol.className = "text-2xl";
    symbol.textContent = sign[1];

    const name = document.createElement("div");
    name.className = "text-xs font-bold mt-1";
    name.textContent = sign[0];

    button.append(symbol, name);
    button.addEventListener("click", () => showZodiac(sign));
    grid.appendChild(button);
  });

  grid.dataset.ready = "yes";
  showZodiac(zodiacSigns[0]);
}

function calculateAgeAndZodiac() {
  const input = $("birth-date-input");
  const box = $("age-result-box");
  if (!input || !input.value) {
    showToast("Please select your birth date.");
    return;
  }

  const birth = new Date(input.value + "T00:00:00");
  const today = new Date();
  today.setHours(0,0,0,0);

  if (Number.isNaN(birth.getTime()) || birth > today) {
    showToast("Please enter a valid birth date.");
    return;
  }

  let years = today.getFullYear() - birth.getFullYear();
  let months = today.getMonth() - birth.getMonth();
  let days = today.getDate() - birth.getDate();

  if (days < 0) {
    months--;
    days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  const totalDays = Math.floor((today - birth) / 86400000);

  let nextBirthday = new Date(
    today.getFullYear(),
    birth.getMonth(),
    birth.getDate()
  );
  if (nextBirthday <= today) {
    nextBirthday = new Date(
      today.getFullYear() + 1,
      birth.getMonth(),
      birth.getDate()
    );
  }

  const daysLeft = Math.ceil((nextBirthday - today) / 86400000);

  setText("age-years-months", `${years} years, ${months} months, ${days} days`);
  setText("age-total-days", totalDays.toLocaleString() + " days");
  setText("next-birthday-days", daysLeft + " days");

  if (box) box.classList.remove("hidden");

  showZodiac(getZodiac(
    birth.getMonth() + 1,
    birth.getDate()
  ));
}

// ==========================================
// 5. LIVE CURRENCY CONVERTER
// ==========================================

const currencyFlags = {
  USD:"🇺🇸", KHR:"🇰🇭", THB:"🇹🇭",
  VND:"🇻🇳", CNY:"🇨🇳", EUR:"🇪🇺"
};

async function fetchLiveRates(force = false) {
  const from = $("curr-from")?.value || "USD";

  if (rateLoading) return;
  if (!force && currentRates && rateBase === from) {
    convertCurrency();
    return;
  }

  rateLoading = true;
  setText("curr-status", "Loading live exchange rates...");

  try {
    const response = await fetch(
      `https://open.er-api.com/v6/latest/${encodeURIComponent(from)}`
    );
    if (!response.ok) throw new Error("Rate service unavailable");

    const data = await response.json();
    if (data.result !== "success" || !data.rates) {
      throw new Error("Invalid rate data");
    }

    currentRates = data;
    rateBase = from;
    convertCurrency();
    setText("curr-status", "Live rates updated: " + new Date().toLocaleString());
  } catch (error) {
    setText("curr-status", "Unable to load rates. Check your internet connection.");
    console.error(error);
  } finally {
    rateLoading = false;
  }
}

function convertCurrency() {
  const amount = Number($("curr-amount")?.value);
  const from = $("curr-from")?.value;
  const to = $("curr-to")?.value;

  if (!from || !to || !Number.isFinite(amount) || amount < 0) {
    setText("curr-result", "Enter a valid amount");
    return;
  }

  setText("label-from-code", from);
  setText("label-to-code", to);
  setText("flag-from-svg", currencyFlags[from] || "🌐");
  setText("flag-to-svg", currencyFlags[to] || "🌐");

  if (!currentRates || rateBase !== from) {
    fetchLiveRates();
    setText("curr-result", "Loading...");
    return;
  }

  const rate = currentRates.rates[to];
  if (typeof rate !== "number") {
    setText("curr-result", "Rate unavailable");
    return;
  }

  const total = amount * rate;
  setText("curr-result", total.toLocaleString(undefined, {
    maximumFractionDigits: 4
  }) + " " + to);

  setText(
    "curr-rate-info",
    `1 ${from} = ${rate.toLocaleString(undefined, {
      maximumFractionDigits: 6
    })} ${to}`
  );

  setText("curr-status", "Live exchange rate");
}

function swapCurrencies() {
  const from = $("curr-from");
  const to = $("curr-to");
  if (!from || !to) return;

  const old = from.value;
  from.value = to.value;
  to.value = old;

  currentRates = null;
  rateBase = "";
  fetchLiveRates(true);
}

// ==========================================
// 6. GOLD / SILVER / PLATINUM
// ==========================================

const metalSymbols = {
  gold24: "XAU",
  gold18: "XAU",
  silver: "XAG",
  platinum: "XPT"
};

async function fetchMetalPrices(force = false) {
  if (metalLoading) return;
  if (Object.keys(metalPrices).length && !force) {
    calculateMetal();
    return;
  }

  metalLoading = true;
  setText("metal-status", "Loading precious metal prices...");

  try {
    const symbols = ["XAU", "XAG", "XPT"];

    const results = await Promise.all(symbols.map(async symbol => {
      const response = await fetch(
        `https://api.gold-api.com/price/${symbol}`
      );
      if (!response.ok) throw new Error(symbol + " price unavailable");
      return response.json();
    }));

    results.forEach(data => {
      if (data.symbol && Number(data.price) > 0) {
        metalPrices[data.symbol] = Number(data.price);
      }
    });

    if (Object.keys(metalPrices).length !== 3) {
      throw new Error("Incomplete metal price data");
    }

    const usdRate = await fetch(
      "https://open.er-api.com/v6/latest/USD"
    );
    const rateData = await usdRate.json();
    const khrRate = rateData.rates?.KHR || 4000;

    const display = (symbol, id1, id2, id3) => {
      const perOz = metalPrices[symbol] * khrRate;
      const perGram = perOz / 31.1034768;
      setText(id1, perOz.toLocaleString(undefined, {maximumFractionDigits:0}) + " KHR / oz");
      setText(id2, (perGram * 37.5).toLocaleString(undefined, {maximumFractionDigits:0}) + " KHR / តម្លឹង");
      setText(id3, (perGram * 3.75).toLocaleString(undefined, {maximumFractionDigits:0}) + " KHR / ជី");
    };

    display("XAU", "gold-oz-price", "gold-tamlung-price", "gold-chi-price");
    display("XAG", "silver-oz-price", "silver-tamlung-price", "silver-chi-price");
    display("XPT", "plat-oz-price", "plat-tamlung-price", "plat-chi-price");

    setText("metal-status", "Market reference prices • " + new Date().toLocaleTimeString());
    calculateMetal();
  } catch (error) {
    setText("metal-status", "Live metal prices unavailable. Please refresh later.");
    console.error("Metal price error:", error);
  } finally {
    metalLoading = false;
  }
}

function calculateMetal() {
  const type = $("metal-type")?.value || "gold24";
  const weight = Number($("metal-weight")?.value);
  const unit = Number($("metal-unit")?.value || 1);
  const totalEl = $("metal-total");

  if (!totalEl) return;

  const symbol = metalSymbols[type];
  const marketPrice = metalPrices[symbol];

  if (!Number.isFinite(weight) || weight <= 0) {
    totalEl.textContent = "Invalid weight";
    return;
  }

  if (!marketPrice) {
    totalEl.textContent = "Loading price...";
    return;
  }

  const usdToKhr = currentRates?.rates?.KHR || 4000;
  const purity = type === "gold18" ? 0.75 : 1;
  const grams = weight * unit * 3.75;
  const pricePerGram = (marketPrice / 31.1034768) * usdToKhr * purity;
  const total = grams * pricePerGram;

  totalEl.textContent = total.toLocaleString(undefined, {
    maximumFractionDigits: 0
  }) + " KHR";
}

// ==========================================
// 7. QR CODE GENERATOR
// ==========================================

function switchQRMode(mode) {
  const gen = $("qr-generate-box");
  const scan = $("qr-scan-box");
  const genBtn = $("qr-mode-gen");
  const scanBtn = $("qr-mode-scan");

  if (gen) gen.classList.toggle("hidden", mode !== "generate");
  if (scan) scan.classList.toggle("hidden", mode !== "scan");

  if (genBtn) {
    genBtn.classList.toggle("bg-white", mode === "generate");
    genBtn.classList.toggle("dark:bg-slate-800", mode === "generate");
    genBtn.classList.toggle("shadow-sm", mode === "generate");
  }

  if (scanBtn) {
    scanBtn.classList.toggle("bg-white", mode === "scan");
    scanBtn.classList.toggle("dark:bg-slate-800", mode === "scan");
    scanBtn.classList.toggle("shadow-sm", mode === "scan");
  }

  if (mode === "generate") stopScanner();
}

function generateQR() {
  const input = $("qr-input");
  const container = $("qrcode-container");
  if (!input || !container) return;

  const text = input.value.trim();
  container.replaceChildren();

  if (!text) return;

  if (typeof QRCode === "undefined") {
    container.textContent = "QR library not loaded.";
    return;
  }

  try {
    new QRCode(container, {
      text,
      width: 220,
      height: 220,
      colorDark: "#000000",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H
    });
  } catch (error) {
    console.error(error);
    showToast("QR generation failed.");
  }
}

function downloadQR() {
  const container = $("qrcode-container");
  if (!container) return;

  const canvas = container.querySelector("canvas");
  const image = container.querySelector("img");

  let url = "";
  if (canvas) url = canvas.toDataURL("image/png");
  else if (image) url = image.src;

  if (!url) {
    showToast("Generate a QR code first.");
    return;
  }

  const link = document.createElement("a");
  link.href = url;
  link.download = "aether-qr-code.png";
  link.click();
}

// ==========================================
// QR SCANNER
// ==========================================

async function startScanner() {
  const reader = $("qr-reader");
  if (!reader) return;

  if (typeof Html5Qrcode === "undefined") {
    showToast("QR scanner library is not loaded.");
    return;
  }

  if (scannerRunning) return;

  try {
    qrScanner = new Html5Qrcode("qr-reader");

    const cameras = await Html5Qrcode.getCameras();
    if (!cameras || !cameras.length) {
      throw new Error("No camera found.");
    }

    await qrScanner.start(
      cameras[0].id,
      { fps: 10, qrbox: { width: 220, height: 220 } },
      decodedText => {
        setText("qr-scanned-text", decodedText);
        if ($("qr-scan-result")) {
          $("qr-scan-result").classList.remove("hidden");
        }
        showToast("QR scanned successfully!");
        stopScanner();
      },
      () => {}
    );

    scannerRunning = true;
    if ($("btn-start-scan")) $("btn-start-scan").classList.add("hidden");
    if ($("btn-stop-scan")) $("btn-stop-scan").classList.remove("hidden");
  } catch (error) {
    console.error(error);
    showToast("Camera error: " + error.message);
  }
}

async function stopScanner() {
  if (!qrScanner) return;

  try {
    if (scannerRunning) await qrScanner.stop();
    await qrScanner.clear();
  } catch (error) {
    console.warn(error);
  }

  qrScanner = null;
  scannerRunning = false;

  if ($("btn-start-scan")) $("btn-start-scan").classList.remove("hidden");
  if ($("btn-stop-scan")) $("btn-stop-scan").classList.add("hidden");
}

// ==========================================
// 8. RANDOM PICKER
// ==========================================

function getRandomItems() {
  const input = $("random-list");
  if (!input) return [];
  return input.value
    .split(/\n|,/)
    .map(item => item.trim())
    .filter(Boolean);
}

function updateRandomCount() {
  const items = getRandomItems();
  const el = $("random-count");
  if (el) {
    el.textContent = "សរុប៖ " + items.length + " ជម្រើស";
  }
}

function pickRandom() {
  const items = getRandomItems();
  const result = $("random-winner");

  if (!items.length) {
    if (result) result.textContent = "សូមបញ្ចូលឈ្មោះជាមុន!";
    return;
  }

  if (randomTimer) {
    clearInterval(randomTimer);
    randomTimer = null;
  }

  if (!result) return;

  let count = 0;
  result.textContent = "កំពុងជ្រើសរើស...";

  randomTimer = setInterval(() => {
    result.textContent = items[
      Math.floor(Math.random() * items.length)
    ];

    count++;

    if (count >= 20) {
      clearInterval(randomTimer);
      randomTimer = null;

      const winner = items[
        Math.floor(Math.random() * items.length)
      ];

      result.textContent = "🎉 " + winner;
    }
  }, 100);
}

// ==========================================
// 9. ABOUT PAGE
// ==========================================

function renderAbout() {
  const about = $("about-description");
  if (!about) return;

  about.textContent =
    "Aether Live Utility is a free collection of useful tools. " +
    "Contact the administrator through Facebook, Telegram or WhatsApp.";
}

// ==========================================
// 10. INITIALIZATION
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  // Restore theme
  const savedTheme = localStorage.getItem("aether-theme");
  const dark = savedTheme !== "light";

  document.documentElement.classList.toggle("dark", dark);
  document.body.classList.toggle("light-theme", !dark);

  // Show home page
  document.querySelectorAll(".tab-content").forEach(el => {
    el.classList.add("hidden");
  });

  if ($("home-menu")) $("home-menu").classList.remove("hidden");
  if ($("tool-back-bar")) $("tool-back-bar").classList.add("hidden");

  // Initialize tools
  renderZodiacGrid();
  generateFancyText();
  updateRandomCount();
  generateQR();
  renderAbout();

  // Currency and metal prices
  fetchLiveRates(true);
  fetchMetalPrices(true);

  // Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  console.log("Aether Live Utility initialized successfully.");
});

// ==========================================
// GLOBAL FUNCTIONS FOR HTML BUTTONS
// ==========================================

window.goHome = goHome;
window.openTool = openTool;
window.toggleTheme = toggleTheme;
window.toggleLanguage = toggleLanguage;

window.processVideoLink = processVideoLink;
window.simulateDownload = simulateDownload;

window.generateFancyText = generateFancyText;
window.calculateAgeAndZodiac = calculateAgeAndZodiac;

window.convertCurrency = convertCurrency;
window.swapCurrencies = swapCurrencies;
window.fetchLiveRates = fetchLiveRates;

window.fetchMetalPrices = fetchMetalPrices;
window.calculateMetal = calculateMetal;

window.switchQRMode = switchQRMode;
window.generateQR = generateQR;
window.downloadQR = downloadQR;
window.startScanner = startScanner;
window.stopScanner = stopScanner;

window.copyText = copyText;
window.updateRandomCount = updateRandomCount;
window.pickRandom = pickRandom;
