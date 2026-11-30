/* ==========================================
   AETHER LIVE UTILITY
   Complete Application JavaScript
   ========================================== */

"use strict";

/* ==========================================
   GLOBAL SETTINGS
   ========================================== */

let currentLang = localStorage.getItem("aether-lang") || "km";
let currentRates = null;
let rateBase = "USD";

let qrScanner = null;
let scannerRunning = false;

let randomTimer = null;

let metalPrices = {
  gold: null,
  silver: null,
  platinum: null
};

let metalLoading = false;

const $ = (id) => document.getElementById(id);

const EXCHANGE_API = "https://open.er-api.com/v6/latest/";
const GOLD_API = "https://api.gold-api.com/price/";

/* ==========================================
   LANGUAGE SYSTEM
   ========================================== */

const translations = {
  km: {
    "app-title": "ប្រអប់ឧបករណ៍ឆ្លាតវៃ",
    "app-subtitle": "Aether Live Utility • ឥតគិតថ្លៃ",
    "home-title": "ប្រអប់ឧបករណ៍ឆ្លាតវៃ",
    "home-description": "ឧបករណ៍ប្រើប្រាស់ប្រចាំថ្ងៃនៅក្នុងកម្មវិធីតែមួយ",
    "tools-title": "ឧបករណ៍របស់យើង",
    "video-title": "ពិនិត្យតំណវីដេអូ",
    "video-description": "ពិនិត្យប្រភេទតំណវីដេអូ",
    "fonts-title": "បង្កើតអក្សរពិសេស",
    "fonts-description": "បម្លែងអក្សររបស់អ្នកទៅជារចនាប័ទ្មផ្សេងៗ",
    "zodiac-title": "គណនាអាយុ និងរាសី",
    "zodiac-description": "គណនាអាយុ និងស្វែងយល់អំពីរាសី",
    "currency-title": "ប្ដូររូបិយប័ណ្ណ",
    "currency-description": "អត្រាប្ដូរប្រាក់បច្ចុប្បន្ន",
    "metals-title": "តម្លៃលោហៈមានតម្លៃ",
    "metals-description": "មាស ប្រាក់ និង Platinum",
    "qr-title": "QR Code",
    "qr-description": "បង្កើត និងស្កេន QR Code",
    "random-title": "Random Picker",
    "random-description": "ជ្រើសរើសដោយចៃដន្យ",
    "about-title": "អំពីយើង",
    "about-description": "ព័ត៌មាន និងទំនាក់ទំនង",
    "back-home": "ត្រឡប់ទៅទំព័រដើម",
    "enter-video": "បញ្ចូលតំណវីដេអូ",
    "check-link": "ពិនិត្យតំណ",
    "enter-text": "បញ្ចូលអត្ថបទ",
    "generate": "បង្កើត",
    "birth-date": "ថ្ងៃខែឆ្នាំកំណើត",
    "calculate": "គណនា",
    "amount": "ចំនួនទឹកប្រាក់",
    "from": "ពី",
    "to": "ទៅ",
    "swap": "ប្ដូរ",
    "refresh": "ធ្វើបច្ចុប្បន្នភាព",
    "loading": "កំពុងផ្ទុក...",
    "qr-text": "បញ្ចូលអត្ថបទ ឬ URL",
    "qr-generate": "បង្កើត QR",
    "qr-start": "ចាប់ផ្ដើមស្កេន",
    "qr-stop": "បញ្ឈប់ការស្កេន",
    "random-placeholder": "បញ្ចូលជម្រើសនីមួយៗ ដោយបំបែកជាបន្ទាត់",
    "random-start": "ចាប់ផ្ដើមជ្រើសរើស",
    "random-stop": "បញ្ឈប់",
    "about-contact": "ទំនាក់ទំនង",
    "copied": "បានចម្លងរួចរាល់!",
    "error": "មានបញ្ហាកើតឡើង",
    "footer": "បង្កើតដោយ AETHER • ឥតគិតថ្លៃ"
  },

  en: {
    "app-title": "Smart Utility Toolbox",
    "app-subtitle": "Aether Live Utility • Free",
    "home-title": "Smart Utility Toolbox",
    "home-description": "Your everyday tools in one application",
    "tools-title": "Our Tools",
    "video-title": "Video Link Checker",
    "video-description": "Check video link types",
    "fonts-title": "Fancy Text Generator",
    "fonts-description": "Transform your text into stylish fonts",
    "zodiac-title": "Age & Zodiac Calculator",
    "zodiac-description": "Calculate your age and discover your zodiac",
    "currency-title": "Currency Converter",
    "currency-description": "Live currency exchange rates",
    "metals-title": "Precious Metals",
    "metals-description": "Gold, Silver and Platinum",
    "qr-title": "QR Code",
    "qr-description": "Generate and scan QR codes",
    "random-title": "Random Picker",
    "random-description": "Pick a random choice",
    "about-title": "About Us",
    "about-description": "Information and contact",
    "back-home": "Back to Home",
    "enter-video": "Enter video URL",
    "check-link": "Check Link",
    "enter-text": "Enter text",
    "generate": "Generate",
    "birth-date": "Date of Birth",
    "calculate": "Calculate",
    "amount": "Amount",
    "from": "From",
    "to": "To",
    "swap": "Swap",
    "refresh": "Refresh",
    "loading": "Loading...",
    "qr-text": "Enter text or URL",
    "qr-generate": "Generate QR",
    "qr-start": "Start Scanner",
    "qr-stop": "Stop Scanner",
    "random-placeholder": "Enter choices, one per line",
    "random-start": "Start Picking",
    "random-stop": "Stop",
    "about-contact": "Contact",
    "copied": "Copied successfully!",
    "error": "Something went wrong",
    "footer": "Created by AETHER • Free"
  }
};

function translatePage() {
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    const value = translations[currentLang]?.[key];

    if (value) {
      element.textContent = value;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    const value = translations[currentLang]?.[key];

    if (value) {
      element.placeholder = value;
    }
  });

  const languageButton = $("language-btn");

  if (languageButton) {
    languageButton.textContent = currentLang === "km" ? "EN" : "ខ្មែរ";
  }
}

function toggleLanguage() {
  currentLang = currentLang === "km" ? "en" : "km";

  localStorage.setItem("aether-lang", currentLang);

  translatePage();

  renderZodiacGrid();
  renderAbout();
}

/* ==========================================
   THEME
   ========================================== */

function toggleTheme() {
  const isLight = document.body.classList.toggle("light-theme");

  localStorage.setItem("aether-theme", isLight ? "light" : "dark");

  updateThemeButton();
}

function updateThemeButton() {
  const button = $("theme-btn");

  if (!button) return;

  const isLight = document.body.classList.contains("light-theme");

  button.textContent = isLight ? "🌙" : "☀️";
}

function initializeTheme() {
  const savedTheme = localStorage.getItem("aether-theme");

  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
  } else {
    document.body.classList.remove("light-theme");
  }

  updateThemeButton();
}

/* ==========================================
   NAVIGATION
   ========================================== */

const toolSections = [
  "home-menu",
  "tab-video",
  "tab-fonts",
  "tab-zodiac",
  "tab-currency",
  "tab-metals",
  "tab-qr",
  "tab-random",
  "tab-about"
];

function openTool(toolName) {
  toolSections.forEach((id) => {
    const element = $(id);

    if (element) {
      element.classList.add("hidden");
    }
  });

  const target = $(toolName);

  if (target) {
    target.classList.remove("hidden");
    target.classList.add("fade-up");
  }

  const backBar = $("tool-back-bar");

  if (backBar) {
    backBar.classList.toggle("hidden", toolName === "home-menu");
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  if (toolName === "tab-currency" && !currentRates) {
    fetchLiveRates();
  }

  if (toolName === "tab-metals" && !metalPrices.gold) {
    fetchMetalPrices();
  }

  if (toolName === "tab-about") {
    renderAbout();
  }
}

function goHome() {
  stopScanner();
  stopRandomPicker();
  openTool("home-menu");
}

/* ==========================================
   VIDEO LINK CHECKER
   ========================================== */

function processVideoLink() {
  const input = $("video-url");
  const result = $("video-result");
  const title = $("video-title");

  if (!input || !result) return;

  const url = input.value.trim();

  if (!url) {
    showMessage(result, "សូមបញ្ចូល URL ជាមុនសិន", "error");
    return;
  }

  let parsed;

  try {
    parsed = new URL(url);
  } catch {
    showMessage(result, "URL មិនត្រឹមត្រូវទេ", "error");
    return;
  }

  if (!["http:", "https:"].includes(parsed.protocol)) {
    showMessage(result, "URL មិនត្រឹមត្រូវទេ", "error");
    return;
  }

  const host = parsed.hostname.toLowerCase();

  let platform = "Website";

  if (host.includes("youtube.com") || host.includes("youtu.be")) {
    platform = "YouTube";
  } else if (host.includes("tiktok.com")) {
    platform = "TikTok";
  } else if (host.includes("facebook.com") || host.includes("fb.watch")) {
    platform = "Facebook";
  } else if (host.includes("instagram.com")) {
    platform = "Instagram";
  } else if (host.includes("vimeo.com")) {
    platform = "Vimeo";
  }

  if (title) {
    title.textContent = platform;
  }

  showMessage(
    result,
    currentLang === "km"
      ? `បានរកឃើញតំណ ${platform}។ ការពិនិត្យនេះមិនមែនជាការទាញយកវីដេអូទេ។`
      : `${platform} link detected. This checker does not download videos.`,
    "success"
  );
}

function simulateDownload() {
  alert(
    currentLang === "km"
      ? "កម្មវិធីនេះមិនមានប្រព័ន្ធទាញយកវីដេអូពី Platform ខាងក្រៅទេ។"
      : "This app does not provide downloading from external platforms."
  );
}

/* ==========================================
   FANCY TEXT GENERATOR
   ========================================== */

const fancyMaps = {
  bold: {
    upper: "𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙",
    lower: "𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳"
  },

  italic: {
    upper: "𝐴𝐵𝐶𝐷𝐸𝐹𝐺𝐻𝐼𝐽𝐾𝐿𝑀𝑁𝑂𝑃𝑄𝑅𝑆𝑇𝑈𝑉𝑊𝑋𝑌𝑍",
    lower: "𝑎𝑏𝑐𝑑𝑒𝑓𝑔ℎ𝑖𝑗𝑘𝑙𝑚𝑛𝑜𝑝𝑞𝑟𝑠𝑡𝑢𝑣𝑤𝑥𝑦𝑧"
  },

  script: {
    upper: "𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵",
    lower: "𝒶𝒷𝒸𝒹ℯ𝒻ℊ𝒽𝒾𝒿𝓀𝓁𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏"
  },

  double: {
    upper: "𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ",
    lower: "𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫"
  },

  monospace: {
    upper: "𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉",
    lower: "𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣"
  }
};

function transformFancy(text, style) {
  const map = fancyMaps[style];

  if (!map) return text;

  const normalUpper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const normalLower = "abcdefghijklmnopqrstuvwxyz";

  return [...text].map((character) => {
    const upperIndex = normalUpper.indexOf(character);

    if (upperIndex !== -1) {
      return [...map.upper][upperIndex] || character;
    }

    const lowerIndex = normalLower.indexOf(character);

    if (lowerIndex !== -1) {
      return [...map.lower][lowerIndex] || character;
    }

    return character;
  }).join("");
}

function generateFancyText() {
  const input = $("fancy-input");
  const output = $("fancy-outputs");

  if (!input || !output) return;

  const value = input.value.trim();

  if (!value) {
    output.innerHTML = `<p class="muted">${currentLang === "km" ? "សូមបញ្ចូលអត្ថបទជាមុនសិន" : "Please enter text first."}</p>`;
    return;
  }

  const styles = [
    ["bold", "𝐁𝐨𝐥𝐝"],
    ["italic", "Italic"],
    ["script", "𝓢𝓬𝓻𝓲𝓹𝓽"],
    ["double", "Double"],
    ["monospace", "Monospace"]
  ];

  output.innerHTML = "";

  styles.forEach(([style, label]) => {
    const transformed = transformFancy(value, style);

    const item = document.createElement("div");
    item.className = "fancy-output";

    const paragraph = document.createElement("p");
    paragraph.textContent = transformed;

    const button = document.createElement("button");
    button.className = "btn btn-primary";
    button.textContent = currentLang === "km" ? "ចម្លង" : "Copy";

    button.addEventListener("click", () => {
      copyText(transformed);
    });

    item.append(paragraph, button);

    const labelElement = document.createElement("small");
    labelElement.className = "muted";
    labelElement.textContent = label;

    const wrapper = document.createElement("div");
    wrapper.append(labelElement, item);

    output.appendChild(wrapper);
  });
}

/* ==========================================
   AGE CALCULATOR
   ========================================== */

function parseDateInput(value) {
  if (!value) return null;

  const [year, month, day] = value.split("-").map(Number);

  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

function calculateAgeAndZodiac() {
  const input = $("birth-date-input");
  const resultBox = $("age-result-box");

  if (!input || !resultBox) return;

  const birth = parseDateInput(input.value);

  if (!birth) {
    showMessage(
      resultBox,
      currentLang === "km" ? "សូមជ្រើសរើសថ្ងៃកំណើតត្រឹមត្រូវ" : "Please select a valid birth date.",
      "error"
    );
    return;
  }

  const now = new Date();

  if (birth > now) {
    showMessage(
      resultBox,
      currentLang === "km" ? "ថ្ងៃកំណើតមិនអាចនៅថ្ងៃអនាគតបានទេ" : "Birth date cannot be in the future.",
      "error"
    );
    return;
  }

  let years = now.getFullYear() - birth.getFullYear();
  let months = now.getMonth() - birth.getMonth();
  let days = now.getDate() - birth.getDate();

  if (days < 0) {
    months--;

    const previousMonthDays = new Date(
      now.getFullYear(),
      now.getMonth(),
      0
    ).getDate();

    days += previousMonthDays;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  const birthUTC = Date.UTC(
    birth.getFullYear(),
    birth.getMonth(),
    birth.getDate()
  );

  const todayUTC = Date.UTC(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  const totalDays = Math.floor(
    (todayUTC - birthUTC) / 86400000
  );

  let nextBirthdayYear = now.getFullYear();

  let nextBirthday = createBirthday(
    nextBirthdayYear,
    birth.getMonth(),
    birth.getDate()
  );

  if (nextBirthday < new Date(now.getFullYear(), now.getMonth(), now.getDate())) {
    nextBirthdayYear++;

    nextBirthday = createBirthday(
      nextBirthdayYear,
      birth.getMonth(),
      birth.getDate()
    );
  }

  const daysUntilBirthday = Math.ceil(
    (
      Date.UTC(
        nextBirthday.getFullYear(),
        nextBirthday.getMonth(),
        nextBirthday.getDate()
      ) - todayUTC
    ) / 86400000
  );

  setText("age-years-months", `${years} ${currentLang === "km" ? "ឆ្នាំ" : "years"} ${months} ${currentLang === "km" ? "ខែ" : "months"} ${days} ${currentLang === "km" ? "ថ្ងៃ" : "days"}`);

  setText("age-total-days", totalDays.toLocaleString());

  setText("next-birthday-days", daysUntilBirthday.toLocaleString());

  resultBox.classList.remove("hidden");

  const zodiac = getZodiac(birth.getMonth() + 1, birth.getDate());

  if (zodiac) {
    showZodiacDetails(zodiac);
  }
}

function createBirthday(year, month, day) {
  if (month === 1 && day === 29) {
    const leap = new Date(year, 1, 29).getMonth() === 1;

    if (!leap) {
      return new Date(year, 2, 1);
    }
  }

  return new Date(year, month, day);
}

/* ==========================================
   ZODIAC
   ========================================== */

const zodiacSigns = [
  {
    name: "Capricorn",
    km: "មករ",
    symbol: "♑",
    start: [12, 22],
    end: [1, 19],
    date: "Dec 22 - Jan 19",
    color: "Brown",
    number: 8,
    description: "Practical, disciplined and ambitious."
  },
  {
    name: "Aquarius",
    km: "កុម្ភៈ",
    symbol: "♒",
    start: [1, 20],
    end: [2, 18],
    date: "Jan 20 - Feb 18",
    color: "Blue",
    number: 4,
    description: "Independent, original and thoughtful."
  },
  {
    name: "Pisces",
    km: "មីន",
    symbol: "♓",
    start: [2, 19],
    end: [3, 20],
    date: "Feb 19 - Mar 20",
    color: "Sea Green",
    number: 7,
    description: "Compassionate, imaginative and gentle."
  },
  {
    name: "Aries",
    km: "មេស",
    symbol: "♈",
    start: [3, 21],
    end: [4, 19],
    date: "Mar 21 - Apr 19",
    color: "Red",
    number: 9,
    description: "Confident, energetic and courageous."
  },
  {
    name: "Taurus",
    km: "ពฤษภ",
    symbol: "♉",
    start: [4, 20],
    end: [5, 20],
    date: "Apr 20 - May 20",
    color: "Green",
    number: 6,
    description: "Reliable, patient and practical."
  },
  {
    name: "Gemini",
    km: "មិថុន",
    symbol: "♊",
    start: [5, 21],
    end: [6, 20],
    date: "May 21 - Jun 20",
    color: "Yellow",
    number: 5,
    description: "Curious, adaptable and communicative."
  },
  {
    name: "Cancer",
    km: "កក្កដ",
    symbol: "♋",
    start: [6, 21],
    end: [7, 22],
    date: "Jun 21 - Jul 22",
    color: "Silver",
    number: 2,
    description: "Caring, intuitive and protective."
  },
  {
    name: "Leo",
    km: "សីហា",
    symbol: "♌",
    start: [7, 23],
    end: [8, 22],
    date: "Jul 23 - Aug 22",
    color: "Gold",
    number: 1,
    description: "Creative, warm and confident."
  },
  {
    name: "Virgo",
    km: "កញ្ញា",
    symbol: "♍",
    start: [8, 23],
    end: [9, 22],
    date: "Aug 23 - Sep 22",
    color: "Navy",
    number: 5,
    description: "Analytical, thoughtful and organized."
  },
  {
    name: "Libra",
    km: "តុលា",
    symbol: "♎",
    start: [9, 23],
    end: [10, 22],
    date: "Sep 23 - Oct 22",
    color: "Pink",
    number: 6,
    description: "Diplomatic, balanced and charming."
  },
  {
    name: "Scorpio",
    km: "វិច្ឆិក",
    symbol: "♏",
    start: [10, 23],
    end: [11, 21],
    date: "Oct 23 - Nov 21",
    color: "Black",
    number: 9,
    description: "Passionate, brave and determined."
  },
  {
    name: "Sagittarius",
    km: "ធ្នូ",
    symbol: "♐",
    start: [11, 22],
    end: [12, 21],
    date: "Nov 22 - Dec 21",
    color: "Purple",
    number: 3,
    description: "Optimistic, adventurous and honest."
  }
];

function getZodiac(month, day) {
  const dateValue = month * 100 + day;

  return zodiacSigns.find((sign) => {
    const start = sign.start[0] * 100 + sign.start[1];
    const end = sign.end[0] * 100 + sign.end[1];

    if (start > end) {
      return dateValue >= start || dateValue <= end;
    }

    return dateValue >= start && dateValue <= end;
  });
}

function renderZodiacGrid() {
  const grid = $("zodiac-grid");

  if (!grid) return;

  grid.innerHTML = "";

  zodiacSigns.forEach((sign) => {
    const card = document.createElement("button");

    card.className = "zodiac-card";

    card.innerHTML = `
      <span class="symbol">${sign.symbol}</span>
      <strong>${currentLang === "km" ? sign.km : sign.name}</strong>
      <small>${sign.date}</small>
    `;

    card.addEventListener("click", () => {
      showZodiacDetails(sign);

      document.querySelectorAll(".zodiac-card").forEach((item) => {
        item.classList.remove("active");
      });

      card.classList.add("active");
    });

    grid.appendChild(card);
  });
}

function showZodiacDetails(sign) {
  setText("z-name", `${sign.symbol} ${currentLang === "km" ? sign.km : sign.name}`);
  setText("z-date", sign.date);
  setText("z-desc", sign.description);
  setText("z-color", sign.color);
  setText("z-number", sign.number);
}

/* ==========================================
   CURRENCY CONVERTER
   ========================================== */

async function fetchLiveRates() {
  const base = $("curr-from")?.value || rateBase;

  setText("curr-status", currentLang === "km" ? "កំពុងទាញយកអត្រាប្ដូរប្រាក់..." : "Fetching exchange rates...");

  try {
    const response = await fetch(`${EXCHANGE_API}${encodeURIComponent(base)}`, {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error("Exchange API unavailable");
    }

    const data = await response.json();

    if (data.result !== "success" || !data.rates) {
      throw new Error("Invalid exchange data");
    }

    currentRates = data.rates;
    rateBase = base;

    setText(
      "curr-status",
      currentLang === "km" ? "បានធ្វើបច្ចុប្បន្នភាពរួចរាល់" : "Rates updated successfully"
    );

    convertCurrency();
  } catch (error) {
    console.error("Currency error:", error);

    setText(
      "curr-status",
      currentLang === "km"
        ? "មិនអាចទាញយកអត្រាប្ដូរប្រាក់បានទេ"
        : "Unable to load exchange rates"
    );

    setText("curr-rate-info", "API unavailable");
  }
}

function convertCurrency() {
  const amount = Number($("curr-amount")?.value || 0);
  const from = $("curr-from")?.value || "USD";
  const to = $("curr-to")?.value || "KHR";

  if (!Number.isFinite(amount) || amount < 0) {
    setText("curr-result", "—");
    return;
  }

  if (!currentRates || rateBase !== from) {
    fetchLiveRates();
    return;
  }

  const rate = currentRates[to];

  if (!rate) {
    setText("curr-result", "—");
    return;
  }

  const converted = amount * rate;

  setText(
    "curr-result",
    `${converted.toLocaleString(undefined, {
      maximumFractionDigits: 4
    })} ${to}`
  );

  setText(
    "curr-rate-info",
    `1 ${from} = ${rate.toLocaleString(undefined, {
      maximumFractionDigits: 6
    })} ${to}`
  );
}

function swapCurrencies() {
  const from = $("curr-from");
  const to = $("curr-to");

  if (!from || !to) return;

  const previousFrom = from.value;

  from.value = to.value;
  to.value = previousFrom;

  currentRates = null;

  fetchLiveRates();
}

/* ==========================================
   PRECIOUS METALS
   ========================================== */

async function fetchMetalPrices() {
  if (metalLoading) return;

  metalLoading = true;

  setText(
    "metal-status",
    currentLang === "km" ? "កំពុងទាញយកតម្លៃ..." : "Loading metal prices..."
  );

  try {
    const [goldResponse, silverResponse, platinumResponse, currencyResponse] =
      await Promise.all([
        fetch(`${GOLD_API}XAU`, { cache: "no-store" }),
        fetch(`${GOLD_API}XAG`, { cache: "no-store" }),
        fetch(`${GOLD_API}XPT`, { cache: "no-store" }),
        fetch(`${EXCHANGE_API}USD`, { cache: "no-store" })
      ]);

    if (
      !goldResponse.ok ||
      !silverResponse.ok ||
      !platinumResponse.ok ||
      !currencyResponse.ok
    ) {
      throw new Error("Metal price API unavailable");
    }

    const [gold, silver, platinum, currency] = await Promise.all([
      goldResponse.json(),
      silverResponse.json(),
      platinumResponse.json(),
      currencyResponse.json()
    ]);

    const usdToKhr = currency?.rates?.KHR;

    if (!usdToKhr) {
      throw new Error("KHR exchange rate unavailable");
    }

    metalPrices.gold = getMetalPrice(gold) * usdToKhr;
    metalPrices.silver = getMetalPrice(silver) * usdToKhr;
    metalPrices.platinum = getMetalPrice(platinum) * usdToKhr;

    updateMetalDisplay();

    setText(
      "metal-status",
      currentLang === "km" ? "តម្លៃបានធ្វើបច្ចុប្បន្នភាព" : "Prices updated"
    );
  } catch (error) {
    console.error("Metal API error:", error);

    setText(
      "metal-status",
      currentLang === "km"
        ? "មិនអាចទាញយកតម្លៃបច្ចុប្បន្នបានទេ"
        : "Unable to load current prices"
    );
  } finally {
    metalLoading = false;
  }
}

function getMetalPrice(data) {
  const price = Number(data?.price);

  if (!Number.isFinite(price) || price <= 0) {
    throw new Error("Invalid metal price");
  }

  return price;
}

function updateMetalDisplay() {
  setText("gold-price", formatKHR(metalPrices.gold));
  setText("silver-price", formatKHR(metalPrices.silver));
  setText("platinum-price", formatKHR(metalPrices.platinum));
}

function formatKHR(value) {
  if (!Number.isFinite(value)) return "—";

  return `${value.toLocaleString(undefined, {
    maximumFractionDigits: 0
  })} KHR`;
}

function calculateMetal() {
  const type = $("metal-type")?.value || "gold";
  const weight = Number($("metal-weight")?.value || 0);
  const unit = Number($("metal-unit")?.value || 1);

  const output = $("metal-calculation-result");

  if (!output) return;

  if (!Number.isFinite(weight) || weight <= 0) {
    showMessage(
      output,
      currentLang === "km" ? "សូមបញ្ចូលទម្ងន់ត្រឹមត្រូវ" : "Enter a valid weight",
      "error"
    );
    return;
  }

  const price = metalPrices[type];

  if (!price) {
    showMessage(
      output,
      currentLang === "km" ? "មិនទាន់មានទិន្នន័យតម្លៃទេ" : "Price data unavailable",
      "error"
    );
    return;
  }

  // 1 chi = 3.75 grams
  // 1 tamlung = 10 chi
  // 1 hun = 0.1 chi
  const grams = weight * unit * 3.75;

  // Metal APIs return price per troy ounce.
  const troyOunceInGrams = 31.1034768;

  const estimate = (price / troyOunceInGrams) * grams;

  showMessage(
    output,
    `${formatKHR(estimate)} (${grams.toFixed(3)} g)`,
    "success"
  );
}

/* ==========================================
   QR CODE GENERATOR
   ========================================== */

function generateQRCode() {
  const input = $("qr-input");
  const output = $("qr-output");

  if (!input || !output) return;

  const value = input.value.trim();

  if (!value) {
    showMessage(
      output,
      currentLang === "km" ? "សូមបញ្ចូលអត្ថបទ ឬ URL" : "Enter text or URL",
      "error"
    );
    return;
  }

  if (typeof QRCode === "undefined") {
    showMessage(output, "QR library unavailable", "error");
    return;
  }

  output.innerHTML = "";

  new QRCode(output, {
    text: value,
    width: 220,
    height: 220,
    colorDark: "#000000",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
  });
}

function downloadQRCode() {
  const output = $("qr-output");

  if (!output) return;

  const image = output.querySelector("img");
  const canvas = output.querySelector("canvas");

  let dataURL = null;

  if (image?.src) {
    dataURL = image.src;
  } else if (canvas) {
    dataURL = canvas.toDataURL("image/png");
  }

  if (!dataURL) {
    alert(currentLang === "km" ? "សូមបង្កើត QR ជាមុនសិន" : "Generate a QR code first.");
    return;
  }

  const link = document.createElement("a");

  link.href = dataURL;
  link.download = "aether-qr-code.png";

  document.body.appendChild(link);
  link.click();
  link.remove();
}

/* ==========================================
   QR SCANNER
   ========================================== */

async function startScanner() {
  const reader = $("reader");

  if (!reader) return;

  if (typeof Html5Qrcode === "undefined") {
    alert("QR scanner library unavailable.");
    return;
  }

  if (scannerRunning) return;

  try {
    qrScanner = new Html5Qrcode("reader");

    await qrScanner.start(
      { facingMode: "environment" },
      {
        fps: 10,
        qrbox: {
          width: 240,
          height: 240
        }
      },
      (decodedText) => {
        setText("qr-scan-result", decodedText);

        stopScanner();

        if (/^https?:\/\//i.test(decodedText)) {
          const open = confirm(
            currentLang === "km"
              ? "តើអ្នកចង់បើកតំណនេះទេ?"
              : "Do you want to open this link?"
          );

          if (open) {
            window.open(decodedText, "_blank", "noopener,noreferrer");
          }
        }
      },
      () => {}
    );

    scannerRunning = true;
  } catch (error) {
    console.error("Scanner error:", error);

    alert(
      currentLang === "km"
        ? "មិនអាចបើកកាមេរ៉ាបានទេ។ សូមអនុញ្ញាត Camera Permission។"
        : "Unable to access camera. Please allow camera permission."
    );

    qrScanner = null;
    scannerRunning = false;
  }
}

async function stopScanner() {
  if (!qrScanner || !scannerRunning) return;

  try {
    await qrScanner.stop();
    await qrScanner.clear();
  } catch (error) {
    console.warn("Scanner stop:", error);
  }

  qrScanner = null;
  scannerRunning = false;
}

/* ==========================================
   RANDOM PICKER
   ========================================== */

function startRandomPicker() {
  const input = $("random-input");
  const output = $("random-result");

  if (!input || !output) return;

  const choices = input.value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

  if (choices.length < 2) {
    showMessage(
      output,
      currentLang === "km"
        ? "សូមបញ្ចូលជម្រើសយ៉ាងតិច ២"
        : "Enter at least two choices",
      "error"
    );
    return;
  }

  stopRandomPicker();

  const resultText = output.querySelector("strong") || output;

  randomTimer = setInterval(() => {
    const randomIndex = Math.floor(Math.random() * choices.length);

    if (resultText.tagName === "STRONG") {
      resultText.textContent = choices[randomIndex];
    } else {
      output.textContent = choices[randomIndex];
    }
  }, 90);
}

function stopRandomPicker() {
  if (randomTimer) {
    clearInterval(randomTimer);
    randomTimer = null;
  }

  const input = $("random-input");
  const output = $("random-result");

  if (!input || !output) return;

  const choices = input.value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

  if (choices.length === 0) return;

  const selected = choices[
    Math.floor(Math.random() * choices.length)
  ];

  const resultText = output.querySelector("strong");

  if (resultText) {
    resultText.textContent = selected;
  } else {
    output.textContent = selected;
  }
}

/* ==========================================
   ABOUT & CONTACT
   ========================================== */

function renderAbout() {
  const container = $("about-content");

  if (!container) return;

  const isKhmer = currentLang === "km";

  const contacts = [
    {
      name: "Facebook",
      value: "AETHER",
      url: "https://www.facebook.com/samnanghunreal/",
      icon: "f"
    },
    {
      name: "Telegram",
      value: "@hunsamnang",
      url: "https://t.me/hunsamnang",
      icon: "➤"
    },
    {
      name: "WhatsApp",
      value: "Contact Us",
      url: "https://wa.me/qr/H35HQISESRRLB1",
      icon: "✆"
    }
  ];

  container.innerHTML = `
    <div class="panel">
      <h2 class="panel-title">AETHER LIVE UTILITY</h2>

      <p class="panel-description">
        ${
          isKhmer
            ? "កម្មវិធីឧបករណ៍ប្រើប្រាស់ឆ្លាតវៃ ដែលបង្កើតឡើងដើម្បីជួយសម្រួលដល់ការងារប្រចាំថ្ងៃ។"
            : "A smart utility application designed to make everyday tasks easier."
        }
      </p>

      <div class="status-badge">
        ● ${isKhmer ? "ឥតគិតថ្លៃ ១០០%" : "100% FREE"}
      </div>

      <div class="divider"></div>

      <h3>${isKhmer ? "ទំនាក់ទំនង" : "Contact Us"}</h3>

      <div class="about-grid">
        ${contacts.map((contact) => `
          <a
            class="contact-link"
            href="${contact.url}"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span class="contact-icon">${contact.icon}</span>

            <span>
              <strong>${contact.name}</strong><br>
              <small class="muted">${contact.value}</small>
            </span>
          </a>
        `).join("")}
      </div>
    </div>
  `;
}

/* ==========================================
   SHARED HELPERS
   ========================================== */

function setText(id, value) {
  const element = $(id);

  if (element) {
    element.textContent = value ?? "";
  }
}

function showMessage(element, message, type = "info") {
  if (typeof element === "string") {
    element = $(element);
  }

  if (!element) return;

  element.textContent = message;

  element.classList.remove(
    "text-red-500",
    "text-green-500",
    "text-blue-500"
  );

  if (type === "error") {
    element.style.color = "#ef4444";
  } else if (type === "success") {
    element.style.color = "#22c55e";
  } else {
    element.style.color = "var(--text)";
  }
}

async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);

    alert(
      currentLang === "km"
        ? "បានចម្លងរួចរាល់!"
        : "Copied successfully!"
    );
  } catch {
    const textarea = document.createElement("textarea");

    textarea.value = value;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";

    document.body.appendChild(textarea);

    textarea.select();

    try {
      document.execCommand("copy");

      alert(
        currentLang === "km"
          ? "បានចម្លងរួចរាល់!"
          : "Copied successfully!"
      );
    } catch {
      alert("Copy failed.");
    }

    textarea.remove();
  }
}

/* ==========================================
   INITIALIZATION
   ========================================== */

function initializeApp() {
  initializeTheme();
  translatePage();

  renderZodiacGrid();
  renderAbout();

  // Set default currency values when fields exist.
  if ($("curr-from") && !$("curr-from").value) {
    $("curr-from").value = "USD";
  }

  if ($("curr-to") && !$("curr-to").value) {
    $("curr-to").value = "KHR";
  }

  // Currency auto refresh.
  if ($("curr-from")) {
    $("curr-from").addEventListener("change", () => {
      currentRates = null;
      fetchLiveRates();
    });
  }

  if ($("curr-to")) {
    $("curr-to").addEventListener("change", convertCurrency);
  }

  if ($("curr-amount")) {
    $("curr-amount").addEventListener("input", convertCurrency);
  }

  // Load live data.
  if ($("curr-from")) {
    fetchLiveRates();
  }

  if ($("metal-status")) {
    fetchMetalPrices();
  }

  // Refresh market data periodically.
  setInterval(() => {
    if (document.visibilityState === "visible") {
      if ($("curr-from")) {
        currentRates = null;
        fetchLiveRates();
      }

      if ($("metal-status")) {
        fetchMetalPrices();
      }
    }
  }, 15 * 60 * 1000);

  // Show home page by default.
  const home = $("home-menu");

  if (home) {
    openTool("home-menu");
  }

  console.log("AETHER LIVE UTILITY initialized successfully.");
}

document.addEventListener("DOMContentLoaded", initializeApp);
