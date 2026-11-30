
/* ==========================================
   AETHER LIVE UTILITY
   Main JavaScript
   ========================================== */

"use strict";

// GLOBAL SETTINGS
let currentLang = "km";
let currentRates = null;
let qrScanner = null;
let randomTimer = null;
let scannerRunning = false;

// HELPER FUNCTIONS
const $ = (id) => document.getElementById(id);

function getElement(...ids) {
  for (const id of ids) {
    const element = $(id);
    if (element) return element;
  }
  return null;
}

function getValue(...ids) {
  const element = getElement(...ids);
  return element ? element.value.trim() : "";
}

function showResult(element, message, type = "") {
  if (!element) return;
  element.textContent = message;
  element.className = `result ${type}`.trim();
  element.style.display = "block";
}

function copyText(text) {
  if (!text) return;

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => alert("Copied successfully!"))
      .catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const area = document.createElement("textarea");
  area.value = text;
  document.body.appendChild(area);
  area.select();

  try {
    document.execCommand("copy");
    alert("Copied successfully!");
  } catch {
    alert("Copy failed. Please copy manually.");
  }

  area.remove();
}

// ==========================================
// 1. HOME / NAVIGATION
// ==========================================

function goHome() {
  document.querySelectorAll(
    ".tool-page, .tool-section, .page"
  ).forEach((element) => {
    element.classList.add("hidden");
  });

  const home = getElement("home", "homePage", "mainHome");

  if (home) {
    home.classList.remove("hidden");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openTool(toolId) {
  document.querySelectorAll(
    ".tool-page, .tool-section, .page"
  ).forEach((element) => {
    element.classList.add("hidden");
  });

  const tool = $(toolId);

  if (tool) {
    tool.classList.remove("hidden");
    tool.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  } else {
    console.warn("Tool section not found:", toolId);
  }
}

function toggleTheme() {
  document.body.classList.toggle("light-theme");

  const isLight = document.body.classList.contains("light-theme");
  localStorage.setItem("aether-theme", isLight ? "light" : "dark");
}

function toggleLanguage() {
  currentLang = currentLang === "km" ? "en" : "km";

  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-km][data-en]").forEach((element) => {
    element.textContent =
      currentLang === "km"
        ? element.dataset.km
        : element.dataset.en;
  });

  document.querySelectorAll("[data-placeholder-km][data-placeholder-en]")
    .forEach((element) => {
      element.placeholder =
        currentLang === "km"
          ? element.dataset.placeholderKm
          : element.dataset.placeholderEn;
    });
}

// ==========================================
// 2. VIDEO DOWNLOADER
// ==========================================

function processVideoLink() {
  const url = getValue("videoUrl", "videoLink", "videoInput");
  const result = getElement("videoResult", "downloadResult");

  if (!url) {
    showResult(result, "Please enter a video URL.", "error");
    return;
  }

  let parsed;

  try {
    parsed = new URL(url);
  } catch {
    showResult(result, "Invalid URL. Please check your link.", "error");
    return;
  }

  if (!["http:", "https:"].includes(parsed.protocol)) {
    showResult(result, "Only HTTP and HTTPS links are supported.", "error");
    return;
  }

  showResult(
    result,
    "Link accepted. A real video download requires a compatible video API or backend. This app does not download the video yet.",
    "warning"
  );
}

function simulateDownload() {
  processVideoLink();
}

// ==========================================
// 3. FANCY FONTS
// ==========================================

const fancyMaps = {
  bold: {
    a: "𝗮", b: "𝗯", c: "𝗰", d: "𝗱", e: "𝗲",
    f: "𝗳", g: "𝗴", h: "𝗵", i: "𝗶", j: "𝗷",
    k: "𝗸", l: "𝗹", m: "𝗺", n: "𝗻", o: "𝗼",
    p: "𝗽", q: "𝗾", r: "𝗿", s: "𝘀", t: "𝘁",
    u: "𝘂", v: "𝘃", w: "𝘄", x: "𝘅", y: "𝘆", z: "𝘇"
  },
  italic: {
    a: "𝘢", b: "𝘣", c: "𝘤", d: "𝘥", e: "𝘦",
    f: "𝘧", g: "𝘨", h: "𝘩", i: "𝘪", j: "𝘫",
    k: "𝘬", l: "𝘭", m: "𝘮", n: "𝘯", o: "𝘰",
    p: "𝘱", q: "𝘲", r: "𝘳", s: "𝘴", t: "𝘵",
    u: "𝘶", v: "𝘷", w: "𝘸", x: "𝘹", y: "𝘺", z: "𝘻"
  },
  script: {
    a: "𝒶", b: "𝒷", c: "𝒸", d: "𝒹", e: "ℯ",
    f: "𝒻", g: "ℊ", h: "𝒽", i: "𝒾", j: "𝒿",
    k: "𝓀", l: "𝓁", m: "𝓂", n: "𝓃", o: "ℴ",
    p: "𝓅", q: "𝓆", r: "𝓇", s: "𝓈", t: "𝓉",
    u: "𝓊", v: "𝓋", w: "𝓌", x: "𝓍", y: "𝓎", z: "𝓏"
  }
};

function transformFancy(text, map) {
  return [...text].map((char) => {
    const lower = char.toLowerCase();
    const converted = map[lower];

    if (!converted) return char;

    return char === lower
      ? converted
      : converted.toUpperCase();
  }).join("");
}

function generateFancyText() {
  const input = getValue("fancyInput", "fancyText", "fontInput");
  const output = getElement("fancyOutput", "fontOutput", "fancyResults");

  if (!input) {
    showResult(output, "Please enter some text.", "error");
    return;
  }

  if (!output) return;

  output.replaceChildren();

  Object.entries(fancyMaps).forEach(([name, map]) => {
    const converted = transformFancy(input, map);

    const item = document.createElement("div");
    item.className = "fancy-result";

    const heading = document.createElement("strong");
    heading.textContent = name.toUpperCase();

    const text = document.createElement("p");
    text.textContent = converted;

    const button = document.createElement("button");
    button.textContent = "Copy";
    button.addEventListener("click", () => copyText(converted));

    item.append(heading, text, button);
    output.appendChild(item);
  });
}

// ==========================================
// 4. AGE & ZODIAC CALCULATOR
// ==========================================

function getZodiac(month, day) {
  const signs = [
    ["Capricorn", 1, 19],
    ["Aquarius", 2, 18],
    ["Pisces", 3, 20],
    ["Aries", 4, 19],
    ["Taurus", 5, 20],
    ["Gemini", 6, 20],
    ["Cancer", 7, 22],
    ["Leo", 8, 22],
    ["Virgo", 9, 22],
    ["Libra", 10, 22],
    ["Scorpio", 11, 21],
    ["Sagittarius", 12, 21],
    ["Capricorn", 12, 31]
  ];

  for (const [name, endMonth, endDay] of signs) {
    if (month < endMonth || (month === endMonth && day <= endDay)) {
      return name;
    }
  }

  return "Capricorn";
}

function calculateAgeAndZodiac() {
  const input = getElement("birthDate", "birthday", "dob");
  const result = getElement("ageResult", "zodiacResult");

  if (!input || !input.value) {
    showResult(result, "Please select your date of birth.", "error");
    return;
  }

  const birth = new Date(input.value + "T00:00:00");
  const today = new Date();

  if (Number.isNaN(birth.getTime()) || birth > today) {
    showResult(result, "Please enter a valid birth date.", "error");
    return;
  }

  let years = today.getFullYear() - birth.getFullYear();
  let months = today.getMonth() - birth.getMonth();
  let days = today.getDate() - birth.getDate();

  if (days < 0) {
    months--;
    const previousMonth = new Date(
      today.getFullYear(),
      today.getMonth(),
      0
    );
    days += previousMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  const zodiac = getZodiac(
    birth.getMonth() + 1,
    birth.getDate()
  );

  showResult(
    result,
    `Age: ${years} years, ${months} months, ${days} days\nZodiac: ${zodiac}`,
    "success"
  );
}

// ==========================================
// 5. CURRENCY CONVERTER
// ==========================================

async function fetchLiveRates(base = "USD") {
  const result = getElement("currencyResult", "conversionResult");

  try {
    if (!/^[A-Z]{3}$/.test(base)) {
      throw new Error("Invalid currency code.");
    }

    showResult(result, "Loading exchange rates...", "warning");

    const response = await fetch(
      `https://open.er-api.com/v6/latest/${encodeURIComponent(base)}`
    );

    if (!response.ok) {
      throw new Error("Currency service is unavailable.");
    }

    const data = await response.json();

    if (data.result !== "success" || !data.rates) {
      throw new Error("Invalid exchange rate data.");
    }

    currentRates = data;
    convertCurrency();

    return data;
  } catch (error) {
    showResult(
      result,
      `Unable to load live exchange rates: ${error.message}`,
      "error"
    );

    return null;
  }
}

function convertCurrency() {
  const amount = Number(getValue("amount", "currencyAmount"));
  const from = getValue("fromCurrency", "from").toUpperCase();
  const to = getValue("toCurrency", "to").toUpperCase();

  const result = getElement("currencyResult", "conversionResult");

  if (!Number.isFinite(amount) || amount < 0 || !from || !to) {
    showResult(result, "Please enter a valid amount and currencies.", "error");
    return;
  }

  if (!currentRates || !currentRates.rates) {
    fetchLiveRates(from);
    return;
  }

  const rates = currentRates.rates;

  if (currentRates.base_code !== from) {
    fetchLiveRates(from);
    return;
  }

  const rate = rates[to];

  if (typeof rate !== "number") {
    showResult(result, `Exchange rate for ${to} is unavailable.`, "error");
    return;
  }

  const converted = amount * rate;

  showResult(
    result,
    `${amount.toLocaleString()} ${from} = ${converted.toLocaleString(
      undefined,
      { maximumFractionDigits: 4 }
    )} ${to}\nRate: 1 ${from} = ${rate} ${to}`,
    "success"
  );
}

function swapCurrencies() {
  const from = getElement("fromCurrency", "from");
  const to = getElement("toCurrency", "to");

  if (!from || !to) return;

  const oldFrom = from.value;
  from.value = to.value;
  to.value = oldFrom;

  currentRates = null;
  convertCurrency();
}

// ==========================================
// 6. GOLD / SILVER / PLATINUM
// ==========================================

function calculateMetal() {
  const type = getValue("metalType", "metal");
  const weight = Number(getValue("metalWeight", "weight"));
  const price = Number(getValue("metalPrice", "price"));
  const result = getElement("metalResult", "metalOutput");

  if (!Number.isFinite(weight) || weight <= 0) {
    showResult(result, "Enter a valid weight.", "error");
    return;
  }

  if (!Number.isFinite(price) || price <= 0) {
    showResult(
      result,
      "Enter a verified market price per gram. No live metal price source is configured.",
      "warning"
    );
    return;
  }

  const total = weight * price;

  showResult(
    result,
    `${type || "Metal"}\nWeight: ${weight} g\nPrice: ${price}\nTotal: ${total.toLocaleString(undefined, {
      maximumFractionDigits: 2
    })}`,
    "success"
  );
}

function simulateLiveMarketTick() {
  // Intentionally disabled.
  // Random price changes are not real market data.
  console.info("Fake market price simulation is disabled.");
}

// ==========================================
// 7. QR CODE GENERATOR
// ==========================================

function switchQRMode(mode) {
  const textPanel = getElement("qrTextPanel", "qrGeneratePanel");
  const scanPanel = getElement("qrScanPanel", "qrScannerPanel");

  if (textPanel) {
    textPanel.classList.toggle("hidden", mode !== "generate");
  }

  if (scanPanel) {
    scanPanel.classList.toggle("hidden", mode !== "scan");
  }
}

function generateQR() {
  const text = getValue("qrText", "qrInput", "qrContent");
  const container = getElement("qrcode", "qrResult", "qrOutput");

  if (!text) {
    alert("Please enter text or a URL.");
    return;
  }

  if (!container) {
    alert("QR output container was not found.");
    return;
  }

  if (typeof QRCode === "undefined") {
    alert("QR Code library is not loaded. Please add the QRCode library script to index.html.");
    return;
  }

  container.replaceChildren();

  try {
    new QRCode(container, {
      text,
      width: 220,
      height: 220,
      colorDark: "#000000",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel
        ? QRCode.CorrectLevel.H
        : 2
    });
  } catch (error) {
    console.error(error);
    alert("Unable to generate QR code.");
  }
}

function downloadQR() {
  const container = getElement("qrcode", "qrResult", "qrOutput");

  if (!container) {
    alert("QR code not found.");
    return;
  }

  const canvas = container.querySelector("canvas");

  if (canvas) {
    const link = document.createElement("a");
    link.download = "aether-qr-code.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    return;
  }

  const image = container.querySelector("img");

  if (image && image.src) {
    const link = document.createElement("a");
    link.download = "aether-qr-code.png";
    link.href = image.src;
    link.click();
    return;
  }

  alert("Please generate a QR code first.");
}

// ==========================================
// QR CODE SCANNER
// Requires html5-qrcode library
// ==========================================

async function startScanner() {
  const scannerElement = getElement(
    "qr-reader",
    "qrScanner",
    "reader"
  );

  const result = getElement("scanResult", "qrScanResult");

  if (!scannerElement) {
    alert("Scanner container was not found.");
    return;
  }

  if (typeof Html5Qrcode === "undefined") {
    alert("QR scanner library is not loaded.");
    return;
  }

  if (scannerRunning) return;

  try {
    qrScanner = new Html5Qrcode(scannerElement.id);

    const cameras = await Html5Qrcode.getCameras();

    if (!cameras || cameras.length === 0) {
      throw new Error("No camera found.");
    }

    const cameraId = cameras[0].id;

    await qrScanner.start(
      cameraId,
      { fps: 10, qrbox: { width: 220, height: 220 } },
      (decodedText) => {
        showResult(result, `Scanned: ${decodedText}`, "success");
        stopScanner();
      },
      () => {}
    );

    scannerRunning = true;
  } catch (error) {
    console.error(error);
    showResult(
      result,
      `Unable to start camera: ${error.message}`,
      "error"
    );
  }
}

async function stopScanner() {
  if (!qrScanner) return;

  try {
    if (scannerRunning) {
      await qrScanner.stop();
    }

    await qrScanner.clear();
  } catch (error) {
    console.warn("Scanner stop:", error);
  }

  scannerRunning = false;
  qrScanner = null;
}

// ==========================================
// 8. RANDOM PICKER
// ==========================================

function updateRandomCount() {
  const input = getElement("randomCount", "pickCount");
  const display = getElement("randomCountValue", "countValue");

  if (input && display) {
    display.textContent = input.value;
  }
}

function pickRandom() {
  const input = getValue(
    "randomItems",
    "randomInput",
    "pickerInput",
    "items"
  );

  const result = getElement(
    "randomResult",
    "pickerResult",
    "winner"
  );

  if (!input) {
    showResult(result, "Please enter some names or items.", "error");
    return;
  }

  const items = input
    .split(/[\n,]+/)
    .map((item) => item.trim())
    .filter(Boolean);

  if (items.length === 0) {
    showResult(result, "No valid items found.", "error");
    return;
  }

  if (randomTimer) {
    clearInterval(randomTimer);
    randomTimer = null;
  }

  let count = 0;
  const maxCount = 15;

  randomTimer = setInterval(() => {
    const randomItem = items[
      Math.floor(Math.random() * items.length)
    ];

    if (result) {
      result.textContent = randomItem;
      result.className = "random-result";
    }

    count++;

    if (count >= maxCount) {
      clearInterval(randomTimer);
      randomTimer = null;

      const winner = items[
        Math.floor(Math.random() * items.length)
      ];

      if (result) {
        result.textContent = `🎉 ${winner}`;
        result.className = "random-result success";
      }
    }
  }, 100);
}

// ==========================================
// INITIALIZATION
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  // Restore saved theme
  const savedTheme = localStorage.getItem("aether-theme");

  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
  }

  // Hide tool sections initially
  document.querySelectorAll(
    ".tool-page, .tool-section, .page"
  ).forEach((element) => {
    if (!element.classList.contains("active")) {
      element.classList.add("hidden");
    }
  });

  // Update random picker count
  updateRandomCount();

  // Automatically load USD rates
  fetchLiveRates("USD");

  console.log("Aether Live Utility initialized.");
});

// ==========================================
// MAKE FUNCTIONS AVAILABLE TO HTML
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

window.calculateMetal = calculateMetal;
window.simulateLiveMarketTick = simulateLiveMarketTick;

window.switchQRMode = switchQRMode;
window.generateQR = generateQR;
window.downloadQR = downloadQR;
window.startScanner = startScanner;
window.stopScanner = stopScanner;

window.copyText = copyText;
window.updateRandomCount = updateRandomCount;
window.pickRandom = pickRandom;

/* ==========================================
   AETHER FIX PATCH
   Navigation + Dark Mode
   ========================================== */

// FIX TOOL NAVIGATION
window.openTool = function (toolId) {
  const home = document.getElementById("home-menu");
  const backBar = document.getElementById("tool-back-bar");

  // Hide home
  if (home) home.classList.add("hidden");

  // Hide all tools
  document.querySelectorAll(".tab-content").forEach((tab) => {
    tab.classList.add("hidden");
  });

  // Show selected tool
  const tool = document.getElementById("tab-" + toolId);

  if (tool) {
    tool.classList.remove("hidden");

    if (backBar) backBar.classList.remove("hidden");

    tool.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  } else {
    console.error("Aether: Tool not found:", "tab-" + toolId);
    alert("Tool not found: " + toolId);
  }
};

// FIX GO HOME
window.goHome = function () {
  document.querySelectorAll(".tab-content").forEach((tab) => {
    tab.classList.add("hidden");
  });

  const home = document.getElementById("home-menu");
  const backBar = document.getElementById("tool-back-bar");

  if (home) home.classList.remove("hidden");
  if (backBar) backBar.classList.add("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};

// FIX DARK MODE
window.toggleTheme = function () {
  const html = document.documentElement;

  html.classList.toggle("dark");

  const isDark = html.classList.contains("dark");

  document.body.classList.toggle("light-theme", !isDark);

  localStorage.setItem(
    "aether-theme",
    isDark ? "dark" : "light"
  );

  const icon = document.getElementById("theme-icon");

  if (icon) {
    icon.setAttribute(
      "data-lucide",
      isDark ? "moon" : "sun"
    );

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }
};

// RESTORE THEME
(function () {
  const savedTheme = localStorage.getItem("aether-theme");

  const isDark = savedTheme !== "light";

  document.documentElement.classList.toggle("dark", isDark);
  document.body.classList.toggle("light-theme", !isDark);
})();

// ENSURE HOME IS VISIBLE
document.addEventListener("DOMContentLoaded", function () {
  const home = document.getElementById("home-menu");
  const backBar = document.getElementById("tool-back-bar");

  document.querySelectorAll(".tab-content").forEach((tab) => {
    tab.classList.add("hidden");
  });

  if (home) home.classList.remove("hidden");
  if (backBar) backBar.classList.add("hidden");

  console.log("Aether navigation fixed successfully.");
});
