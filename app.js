
/* =========================================================
   AETHER LIVE UTILITY
   Complete JavaScript - Khmer / English
   Themes: Light / Dark / Midnight / Ocean
========================================================= */

"use strict";

/* -----------------------------
   GLOBAL SETTINGS
----------------------------- */

let currentLang = localStorage.getItem("aether-language") || "km";
let currentTheme = localStorage.getItem("aether-theme") || "light";

let currencyRates = {};
let currencyBase = "";
let metalPrices = {
    gold: 0,
    silver: 0,
    platinum: 0,
    usdToKhr: 4000
};

let qrCodeInstance = null;
let html5QrCode = null;
let toastTimer = null;

const $ = (id) => document.getElementById(id);

const numberFormat = (number, digits = 2) =>
    Number(number).toLocaleString("en-US", {
        maximumFractionDigits: digits
    });

/* -----------------------------
   TRANSLATIONS
----------------------------- */

const translations = {
    km: {
        "app-title": "ប្រអប់ឧបករណ៍ឆ្លាតវៃ",
        "app-subtitle": "Aether Live Utility • ឥតគិតថ្លៃ",
        "hero-title": "ជ្រើសរើសមុខងារដែលអ្នកចង់ប្រើ",
        "hero-desc": "រៀបចំតាមលំដាប់ ងាយស្រួលប្រើប្រាស់ និងឥតគិតថ្លៃ",
        "lbl-about-btn": "អំពីយើង",
        "lbl-home-top": "ទំព័រដើម",
        "lbl-back-home": "ត្រឡប់ទៅទំព័រដើម",
        "card-video-title": "ពិនិត្យ Link វីដេអូ",
        "card-video-desc": "Video Link Checker",
        "card-fonts-title": "បង្កើតអក្សរស្អាតៗ",
        "card-fonts-desc": "English Styles",
        "card-zodiac-title": "តារានិករ និងគណនាអាយុ",
        "card-zodiac-desc": "12 Zodiac & Age",
        "card-curr-title": "គណនាលុយ (Live)",
        "card-curr-desc": "KHR / USD / THB...",
        "card-metals-title": "ហាងឆេងមាស ប្រាក់",
        "card-metals-desc": "Gold / Silver / Platinum",
        "card-qr-title": "ស្កេន / បង្កើត QR",
        "card-qr-desc": "Generate & Scan",
        "card-random-title": "ជ្រើសរើសចៃដន្យ",
        "card-random-desc": "Random Picker",
        "about-heading": "អំពីកម្មវិធី Web App & Admin",
        "about-sub": "ទំនាក់ទំនង Admin",
        "footer-copy": "© 2026 Aether Toolbox - កម្មវិធី Live ឥតគិតថ្លៃ"
    },

    en: {
        "app-title": "Smart Utility Toolbox",
        "app-subtitle": "Aether Live Utility • Free",
        "hero-title": "Choose a tool to get started",
        "hero-desc": "Simple, useful and completely free tools",
        "lbl-about-btn": "About",
        "lbl-home-top": "Home",
        "lbl-back-home": "Back to Home",
        "card-video-title": "Video Link Checker",
        "card-video-desc": "Check video URLs",
        "card-fonts-title": "Fancy Text Generator",
        "card-fonts-desc": "English Styles",
        "card-zodiac-title": "Zodiac & Age Calculator",
        "card-zodiac-desc": "12 Zodiac & Age",
        "card-curr-title": "Currency Converter",
        "card-curr-desc": "KHR / USD / THB...",
        "card-metals-title": "Precious Metals Prices",
        "card-metals-desc": "Gold / Silver / Platinum",
        "card-qr-title": "QR Generator & Scanner",
        "card-qr-desc": "Generate & Scan",
        "card-random-title": "Random Picker",
        "card-random-desc": "Pick a random winner",
        "about-heading": "About Aether Toolbox & Admin",
        "about-sub": "Contact Administrator",
        "footer-copy": "© 2026 Aether Toolbox - Free Live Utility"
    }
};

/* -----------------------------
   TOAST MESSAGE
----------------------------- */

function showToast(message) {
    const toast = $("toast");
    const text = $("toast-msg");

    if (!toast || !text) return;

    text.textContent = message;
    toast.classList.remove("translate-y-24", "opacity-0");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.add("translate-y-24", "opacity-0");
    }, 2600);
}

/* -----------------------------
   LANGUAGE
----------------------------- */

function toggleLanguage() {
    currentLang = currentLang === "km" ? "en" : "km";

    localStorage.setItem("aether-language", currentLang);

    applyLanguage();
}

function applyLanguage() {
    document.documentElement.lang = currentLang;

    const dictionary = translations[currentLang];

    Object.entries(dictionary).forEach(([id, value]) => {
        const element = $(id);
        if (element) element.textContent = value;
    });

    const langButton = $("btn-lang");

    if (langButton) {
        langButton.textContent = currentLang === "km" ? "EN" : "ខ្មែរ";
    }

    renderAbout();
    updateRandomCount();
    updateLanguageDependentText();

    if ($("birth-date-input")?.value) {
        calculateAgeAndZodiac();
    }

    if ($("z-name")?.textContent) {
        const selected = zodiacData.findIndex(
            item => item.name.km === $("z-name").dataset.name
        );

        if (selected >= 0) showZodiac(selected);
    }
}

function updateLanguageDependentText() {
    const en = currentLang === "en";

    const videoInput = $("video-url");
    if (videoInput) {
        videoInput.placeholder = en
            ? "Paste a video URL..."
            : "បិទភ្ជាប់ Link វីដេអូ...";
    }

    const refreshButton = document.querySelector(
        "button[onclick='fetchLiveRates(true)']"
    );

    if (refreshButton) {
        refreshButton.textContent = en ? "Refresh" : "ធ្វើបច្ចុប្បន្នភាព";
    }

    const ageButton = document.querySelector(
        "button[onclick='calculateAgeAndZodiac()']"
    );

    if (ageButton) {
        ageButton.textContent = en ? "Calculate Age" : "គណនាអាយុ";
    }
}

/* -----------------------------
   THEME SYSTEM
----------------------------- */

const themes = ["light", "dark", "midnight", "ocean"];

function toggleTheme() {
    const currentIndex = themes.indexOf(currentTheme);

    currentTheme = themes[(currentIndex + 1) % themes.length];

    localStorage.setItem("aether-theme", currentTheme);

    applyTheme();

    const names = {
        km: {
            light: "ពន្លឺ",
            dark: "ងងឹត",
            midnight: "ពាក់កណ្ដាលអធ្រាត្រ",
            ocean: "មហាសមុទ្រ"
        },
        en: {
            light: "Light",
            dark: "Dark",
            midnight: "Midnight",
            ocean: "Ocean"
        }
    };

    showToast(
        (currentLang === "km" ? "Theme៖ " : "Theme: ") +
        names[currentLang][currentTheme]
    );
}

function applyTheme() {
    const root = document.documentElement;

    root.classList.remove("dark");
    root.removeAttribute("data-theme");

    if (currentTheme === "dark") {
        root.classList.add("dark");
    } else if (currentTheme === "midnight" || currentTheme === "ocean") {
        root.setAttribute("data-theme", currentTheme);
    }

    const icon = $("theme-icon");

    if (icon) {
        const icons = {
            light: "sun",
            dark: "moon",
            midnight: "moon-star",
            ocean: "waves"
        };

        icon.setAttribute("data-lucide", icons[currentTheme]);
    }

    const button = $("btn-theme");

    if (button) {
        button.title = "Theme: " + currentTheme;
        button.setAttribute("aria-label", "Change theme");
    }

    refreshIcons();
}

/* -----------------------------
   NAVIGATION
----------------------------- */

function openTool(name) {
    const home = $("home-menu");
    const backBar = $("tool-back-bar");
    const homeButton = $("btn-home-top");

    if (home) home.classList.add("hidden");

    document.querySelectorAll(".tab-content").forEach(section => {
        section.classList.add("hidden");
    });

    const target = $("tab-" + name);

    if (target) {
        target.classList.remove("hidden");
    } else {
        goHome();
        return;
    }

    backBar?.classList.remove("hidden");
    homeButton?.classList.remove("hidden");

    if (name === "fonts") generateFancyText();
    if (name === "qr") generateQR();
    if (name === "about") renderAbout();
    if (name === "currency") fetchLiveRates();
    if (name === "metals") fetchMetalPrices();

    if (name !== "qr") stopScanner();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    refreshIcons();
}

function goHome() {
    $("home-menu")?.classList.remove("hidden");
    $("tool-back-bar")?.classList.add("hidden");
    $("btn-home-top")?.classList.add("hidden");

    document.querySelectorAll(".tab-content").forEach(section => {
        section.classList.add("hidden");
    });

    stopScanner();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    refreshIcons();
}

/* -----------------------------
   LUCIDE SVG ICONS
----------------------------- */

function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
        window.lucide.createIcons();
    }
}

/* -----------------------------
   VIDEO LINK CHECKER
----------------------------- */

function processVideoLink() {
    const input = $("video-url");
    const result = $("video-result");
    const title = $("video-title");

    if (!input || !result || !title) return;

    const value = input.value.trim();

    if (!value) {
        showToast(currentLang === "km"
            ? "សូមបញ្ចូល Link ជាមុនសិន"
            : "Please enter a URL first");
        return;
    }

    let url;

    try {
        url = new URL(value);
    } catch {
        showToast(currentLang === "km"
            ? "Link មិនត្រឹមត្រូវទេ"
            : "Invalid URL");
        return;
    }

    if (!["http:", "https:"].includes(url.protocol)) {
        showToast("Invalid URL");
        return;
    }

    title.textContent = currentLang === "km"
        ? "Link ត្រឹមត្រូវ • " + url.hostname
        : "Valid link • " + url.hostname;

    result.classList.remove("hidden");

    showToast(currentLang === "km"
        ? "ពិនិត្យ Link រួចរាល់"
        : "URL check complete");
}

function simulateDownload(format) {
    showToast(currentLang === "km"
        ? "មុខងារទាញយកមិនទាន់ភ្ជាប់ Server ទេ"
        : format + " download service is not connected yet");
}

/* -----------------------------
   FANCY TEXT GENERATOR
----------------------------- */

const fancyMaps = [
    {
        name: "Bold",
        convert: char => {
            const code = char.codePointAt(0);
            if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D400 + code - 65);
            if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D41A + code - 97);
            if (code >= 48 && code <= 57) return String.fromCodePoint(0x1D7CE + code - 48);
            return char;
        }
    },
    {
        name: "Italic",
        convert: char => {
            const code = char.codePointAt(0);
            if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D434 + code - 65);
            if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D44E + code - 97);
            return char;
        }
    },
    {
        name: "Bold Italic",
        convert: char => {
            const code = char.codePointAt(0);
            if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D468 + code - 65);
            if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D482 + code - 97);
            return char;
        }
    },
    {
        name: "Monospace",
        convert: char => {
            const code = char.codePointAt(0);
            if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D670 + code - 65);
            if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D68A + code - 97);
            if (code >= 48 && code <= 57) return String.fromCodePoint(0x1D7F6 + code - 48);
            return char;
        }
    },
    {
        name: "Double Struck",
        convert: char => {
            const code = char.codePointAt(0);
            if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D538 + code - 65);
            if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D552 + code - 97);
            return char;
        }
    },
    {
        name: "Full Width",
        convert: char => {
            const code = char.codePointAt(0);
            if (code >= 33 && code <= 126) return String.fromCodePoint(code + 0xFEE0);
            return char;
        }
    }
];

function generateFancyText() {
    const input = $("fancy-input");
    const output = $("fancy-outputs");

    if (!input || !output) return;

    const value = input.value;

    output.innerHTML = "";

    fancyMaps.forEach(style => {
        const converted = Array.from(value)
            .map(char => style.convert(char))
            .join("");

        const card = document.createElement("div");
        card.className =
            "aether-panel rounded-xl p-3 flex items-center justify-between gap-3";

        const content = document.createElement("div");
        content.className = "min-w-0 flex-1";

        const label = document.createElement("div");
        label.className = "text-xs text-slate-500 mb-1";
        label.textContent = style.name;

        const text = document.createElement("div");
        text.className = "text-sm font-semibold break-all";
        text.textContent = converted || " ";

        const button = document.createElement("button");
        button.type = "button";
        button.className =
            "px-3 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold shrink-0";
        button.textContent = currentLang === "km" ? "ចម្លង" : "Copy";

        button.addEventListener("click", () => copyText(converted));

        content.append(label, text);
        card.append(content, button);
        output.appendChild(card);
    });
}

/* -----------------------------
   ZODIAC DATA
----------------------------- */

const zodiacData = [
    {
        name: { km: "មេស", en: "Aries" },
        date: "Mar 21 - Apr 19",
        symbol: "♈",
        color: { km: "ក្រហម", en: "Red" },
        number: 9,
        desc: {
            km: "មានភាពក្លាហាន សកម្ម និងចូលចិត្តចាប់ផ្តើមអ្វីថ្មីៗ។",
            en: "Brave, energetic and always ready to start something new."
        },
        start: [3, 21],
        end: [4, 19]
    },
    {
        name: { km: "ឧសភ", en: "Taurus" },
        date: "Apr 20 - May 20",
        symbol: "♉",
        color: { km: "បៃតង", en: "Green" },
        number: 6,
        desc: {
            km: "មានភាពអត់ធ្មត់ ស្រឡាញ់ស្ថិរភាព និងភាពស្រស់ស្អាត។",
            en: "Patient, dependable and appreciates stability."
        },
        start: [4, 20],
        end: [5, 20]
    },
    {
        name: { km: "មិថុន", en: "Gemini" },
        date: "May 21 - Jun 20",
        symbol: "♊",
        color: { km: "លឿង", en: "Yellow" },
        number: 5,
        desc: {
            km: "ឆ្លាតវៃ ចូលចិត្តទំនាក់ទំនង និងរៀនអ្វីថ្មីៗ។",
            en: "Curious, adaptable and enjoys communication."
        },
        start: [5, 21],
        end: [6, 20]
    },
    {
        name: { km: "កក្កដ", en: "Cancer" },
        date: "Jun 21 - Jul 22",
        symbol: "♋",
        color: { km: "ស", en: "White" },
        number: 2,
        desc: {
            km: "មានចិត្តទន់ភ្លន់ ស្រឡាញ់គ្រួសារ និងយកចិត្តទុកដាក់។",
            en: "Caring, intuitive and deeply values family."
        },
        start: [6, 21],
        end: [7, 22]
    },
    {
        name: { km: "សីហ", en: "Leo" },
        date: "Jul 23 - Aug 22",
        symbol: "♌",
        color: { km: "មាស", en: "Gold" },
        number: 1,
        desc: {
            km: "មានភាពជាអ្នកដឹកនាំ ក្លាហាន និងមានទំនុកចិត្ត។",
            en: "Confident, generous and naturally expressive."
        },
        start: [7, 23],
        end: [8, 22]
    },
    {
        name: { km: "កញ្ញា", en: "Virgo" },
        date: "Aug 23 - Sep 22",
        symbol: "♍",
        color: { km: "ខៀវ", en: "Blue" },
        number: 5,
        desc: {
            km: "ម៉ត់ចត់ មានរបៀបរៀបរយ និងចូលចិត្តភាពច្បាស់លាស់។",
            en: "Practical, organized and detail-oriented."
        },
        start: [8, 23],
        end: [9, 22]
    },
    {
        name: { km: "តុលា", en: "Libra" },
        date: "Sep 23 - Oct 22",
        symbol: "♎",
        color: { km: "ផ្កាឈូក", en: "Pink" },
        number: 6,
        desc: {
            km: "ស្រឡាញ់សន្តិភាព យុត្តិធម៌ និងភាពស្មើគ្នា។",
            en: "Diplomatic, fair-minded and values harmony."
        },
        start: [9, 23],
        end: [10, 22]
    },
    {
        name: { km: "វិច្ឆិក", en: "Scorpio" },
        date: "Oct 23 - Nov 21",
        symbol: "♏",
        color: { km: "ក្រហមចាស់", en: "Maroon" },
        number: 8,
        desc: {
            km: "មានការតាំងចិត្តខ្ពស់ និងចូលចិត្តស្វែងយល់ជ្រៅ។",
            en: "Determined, focused and deeply intuitive."
        },
        start: [10, 23],
        end: [11, 21]
    },
    {
        name: { km: "ធ្នូ", en: "Sagittarius" },
        date: "Nov 22 - Dec 21",
        symbol: "♐",
        color: { km: "ស្វាយ", en: "Purple" },
        number: 3,
        desc: {
            km: "ស្រឡាញ់សេរីភាព ដំណើរកម្សាន្ត និងការផ្សងព្រេង។",
            en: "Adventurous, optimistic and loves freedom."
        },
        start: [11, 22],
        end: [12, 21]
    },
    {
        name: { km: "មករ", en: "Capricorn" },
        date: "Dec 22 - Jan 19",
        symbol: "♑",
        color: { km: "ត្នោត", en: "Brown" },
        number: 4,
        desc: {
            km: "មានវិន័យ ខិតខំប្រឹងប្រែង និងផ្តោតលើគោលដៅ។",
            en: "Disciplined, ambitious and hardworking."
        },
        start: [12, 22],
        end: [1, 19]
    },
    {
        name: { km: "កុម្ភៈ", en: "Aquarius" },
        date: "Jan 20 - Feb 18",
        symbol: "♒",
        color: { km: "ខៀវស្រាល", en: "Light Blue" },
        number: 7,
        desc: {
            km: "មានគំនិតច្នៃប្រឌិត ស្រឡាញ់ការផ្លាស់ប្តូរ។",
            en: "Independent, innovative and forward-thinking."
        },
        start: [1, 20],
        end: [2, 18]
    },
    {
        name: { km: "មីន", en: "Pisces" },
        date: "Feb 19 - Mar 20",
        symbol: "♓",
        color: { km: "សមុទ្រ", en: "Sea Green" },
        number: 7,
        desc: {
            km: "មានមេត្តា ស្រមើស្រមៃ និងយល់ចិត្តអ្នកដទៃ។",
            en: "Compassionate, imaginative and empathetic."
        },
        start: [2, 19],
        end: [3, 20]
    }
];

function renderZodiacGrid() {
    const grid = $("zodiac-grid");
    if (!grid) return;

    grid.innerHTML = "";

    zodiacData.forEach((item, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className =
            "aether-panel rounded-xl p-3 text-center hover:border-indigo-500 transition";

        const symbol = document.createElement("div");
        symbol.className = "text-2xl mb-1";
        symbol.textContent = item.symbol;

        const name = document.createElement("div");
        name.className = "text-xs font-bold";
        name.textContent = item.name[currentLang];

        button.append(symbol, name);
        button.addEventListener("click", () => showZodiac(index));

        grid.appendChild(button);
    });
}

function showZodiac(index) {
    const item = zodiacData[index];
    if (!item) return;

    $("z-name").textContent = item.name[currentLang];
    $("z-name").dataset.name = item.name.km;

    $("z-date").textContent = item.date;
    $("z-desc").textContent = item.desc[currentLang];
    $("z-color").textContent = item.color[currentLang];
    $("z-number").textContent = item.number;

    const detail = $("zodiac-detail");
    detail?.classList.remove("hidden");
}

/* -----------------------------
   AGE CALCULATOR
----------------------------- */

function calculateAgeAndZodiac() {
    const input = $("birth-date-input");
    if (!input?.value) {
        showToast(currentLang === "km"
            ? "សូមជ្រើសរើសថ្ងៃខែឆ្នាំកំណើត"
            : "Please select your birth date");
        return;
    }

    const birth = new Date(input.value + "T00:00:00");
    const today = new Date();

    if (Number.isNaN(birth.getTime()) || birth > today) {
        showToast(currentLang === "km"
            ? "ថ្ងៃកំណើតមិនត្រឹមត្រូវទេ"
            : "Invalid birth date");
        return;
    }

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
        months--;
        const previousMonthDays = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        ).getDate();

        days += previousMonthDays;
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    const totalDays = Math.floor(
        (today - birth) / 86400000
    );

    let nextBirthday = new Date(
        today.getFullYear(),
        birth.getMonth(),
        birth.getDate()
    );

    if (nextBirthday < today) {
        nextBirthday = new Date(
            today.getFullYear() + 1,
            birth.getMonth(),
            birth.getDate()
        );
    }

    const daysUntilBirthday = Math.ceil(
        (nextBirthday - today) / 86400000
    );

    $("age-years-months").textContent =
        currentLang === "km"
            ? `${years} ឆ្នាំ ${months} ខែ ${days} ថ្ងៃ`
            : `${years} years ${months} months ${days} days`;

    $("age-total-days").textContent =
        numberFormat(totalDays, 0) +
        (currentLang === "km" ? " ថ្ងៃ" : " days");

    $("next-birthday-days").textContent =
        daysUntilBirthday +
        (currentLang === "km" ? " ថ្ងៃទៀត" : " days left");

    $("age-result-box")?.classList.remove("hidden");

    const month = birth.getMonth() + 1;
    const day = birth.getDate();

    const index = zodiacData.findIndex(item => {
        const [startMonth, startDay] = item.start;
        const [endMonth, endDay] = item.end;

        const value = month * 100 + day;
        const start = startMonth * 100 + startDay;
        const end = endMonth * 100 + endDay;

        if (start > end) {
            return value >= start || value <= end;
        }

        return value >= start && value <= end;
    });

    if (index >= 0) showZodiac(index);
}

/* -----------------------------
   CURRENCY CONVERTER
----------------------------- */

const currencyFlags = {
    USD: "#1d4ed8",
    KHR: "#dc2626",
    THB: "#2563eb",
    VND: "#dc2626",
    CNY: "#dc2626",
    EUR: "#1d4ed8"
};

function flagSVG(code) {
    const color = currencyFlags[code] || "#64748b";

    return `
        <svg width="26" height="18" viewBox="0 0 26 18"
             xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="0.5" y="0.5" width="25" height="17" rx="3"
                  fill="${color}" opacity=".16"
                  stroke="${color}"/>
            <circle cx="13" cy="9" r="4" fill="${color}"/>
        </svg>
    `;
}

function updateCurrencyFlags() {
    const from = $("curr-from")?.value || "USD";
    const to = $("curr-to")?.value || "KHR";

    if ($("flag-from-svg")) {
        $("flag-from-svg").innerHTML = flagSVG(from);
    }

    if ($("flag-to-svg")) {
        $("flag-to-svg").innerHTML = flagSVG(to);
    }

    if ($("label-from-code")) $("label-from-code").textContent = from;
    if ($("label-to-code")) $("label-to-code").textContent = to;
}

async function fetchLiveRates(force = false) {
    const base = $("curr-from")?.value || "USD";

    if (!force && currencyBase === base && Object.keys(currencyRates).length) {
        convertCurrency();
        return;
    }

    const status = $("curr-status");

    if (status) {
        status.textContent = currentLang === "km"
            ? "កំពុងទាញយកអត្រាប្តូរប្រាក់..."
            : "Loading exchange rates...";
    }

    try {
        const response = await fetch(
            `https://open.er-api.com/v6/latest/${base}`,
            { cache: force ? "no-store" : "default" }
        );

        if (!response.ok) throw new Error("Rate API error");

        const data = await response.json();

        if (data.result !== "success") {
            throw new Error("Rate data unavailable");
        }

        currencyRates = data.rates;
        currencyBase = base;

        convertCurrency();

        if (status) {
            status.textContent = currentLang === "km"
                ? "បានធ្វើបច្ចុប្បន្នភាពអត្រាប្តូរប្រាក់"
                : "Exchange rates updated";
        }
    } catch (error) {
        console.error(error);

        if (status) {
            status.textContent = currentLang === "km"
                ? "មិនអាចទាញយកអត្រាប្តូរប្រាក់បានទេ"
                : "Unable to load exchange rates";
        }
    }
}

function convertCurrency() {
    const amount = Number($("curr-amount")?.value || 0);
    const from = $("curr-from")?.value || "USD";
    const to = $("curr-to")?.value || "KHR";

    updateCurrencyFlags();

    if (!Object.keys(currencyRates).length || currencyBase !== from) {
        fetchLiveRates();
        return;
    }

    const rate = currencyRates[to];

    if (!rate || !Number.isFinite(rate)) {
        $("curr-result").textContent = "--";
        return;
    }

    const result = amount * rate;

    $("curr-result").textContent =
        numberFormat(result, 2) + " " + to;

    $("curr-rate-info").textContent =
        `1 ${from} = ${numberFormat(rate, 4)} ${to}`;
}

function swapCurrencies() {
    const from = $("curr-from");
    const to = $("curr-to");

    if (!from || !to) return;

    const oldFrom = from.value;

    from.value = to.value;
    to.value = oldFrom;

    currencyBase = "";

    fetchLiveRates(true);
}

/* -----------------------------
   METAL PRICES
----------------------------- */

async function fetchMetalPrices(force = false) {
    const status = $("metal-status");

    if (status) {
        status.textContent = currentLang === "km"
            ? "កំពុងទាញយកតម្លៃលោហៈ..."
            : "Loading metal prices...";
    }

    try {
        const symbols = [
            ["gold", "XAU"],
            ["silver", "XAG"],
            ["platinum", "XPT"]
        ];

        const responses = await Promise.all(
            symbols.map(async ([key, symbol]) => {
                const response = await fetch(
                    `https://api.gold-api.com/price/${symbol}`,
                    { cache: force ? "no-store" : "default" }
                );

                if (!response.ok) throw new Error("Metal API error");

                const data = await response.json();

                return [key, Number(data.price)];
            })
        );

        responses.forEach(([key, price]) => {
            if (Number.isFinite(price) && price > 0) {
                metalPrices[key] = price;
            }
        });

        try {
            const rateResponse = await fetch(
                "https://open.er-api.com/v6/latest/USD"
            );

            const rateData = await rateResponse.json();

            if (rateData.rates?.KHR) {
                metalPrices.usdToKhr = rateData.rates.KHR;
            }
        } catch (error) {
            console.warn("KHR rate unavailable", error);
        }

        renderMetalPrices();
        calculateMetal();

        if (status) {
            status.textContent = currentLang === "km"
                ? "តម្លៃបានធ្វើបច្ចុប្បន្នភាព • USD → KHR"
                : "Prices updated • USD → KHR";
        }
    } catch (error) {
        console.error(error);

        if (status) {
            status.textContent = currentLang === "km"
                ? "មិនអាចទាញយកតម្លៃបានទេ សូមសាកល្បងម្ដងទៀត"
                : "Unable to load prices. Please try again.";
        }
    }
}

function metalPricePerGram(type) {
    const ounce = metalPrices[type] || 0;

    // One troy ounce = 31.1034768 grams
    let price = ounce / 31.1034768;

    if (type === "gold") price *= 1;
    if (type === "silver") price *= 1;
    if (type === "platinum") price *= 1;

    return price * metalPrices.usdToKhr;
}

function renderMetalPrices() {
    const data = [
        {
            key: "gold",
            prefix: "gold"
        },
        {
            key: "silver",
            prefix: "silver"
        },
        {
            key: "platinum",
            prefix: "plat"
        }
    ];

    data.forEach(item => {
        const ounce = metalPrices[item.key];

        if (!ounce) return;

        const pricePerGram = metalPricePerGram(item.key);

        const ozElement = $(item.prefix + "-oz-price");
        const tamlungElement = $(item.prefix + "-tamlung-price");
        const chiElement = $(item.prefix + "-chi-price");

        if (ozElement) {
            ozElement.textContent =
                "$" + numberFormat(ounce) + " / oz";
        }

        if (tamlungElement) {
            tamlungElement.textContent =
                "10 ជី / Tamlung: " +
                numberFormat(pricePerGram * 37.5, 0) + " KHR";
        }

        if (chiElement) {
            chiElement.textContent =
                "1 ជី / Chi: " +
                numberFormat(pricePerGram * 3.75, 0) + " KHR";
        }
    });
}

function calculateMetal() {
    const type = $("metal-type")?.value || "gold24";
    const weight = Number($("metal-weight")?.value || 0);
    const unit = Number($("metal-unit")?.value || 1);

    let priceType = type;

    if (type === "gold24" || type === "gold18") {
        priceType = "gold";
    }

    const pricePerGram = metalPricePerGram(priceType);

    let purity = 1;

    if (type === "gold18") purity = 0.75;

    const total = pricePerGram * weight * unit * purity;

    $("metal-total").textContent = pricePerGram > 0
        ? numberFormat(total, 0) + " KHR"
        : "--";
}

/* -----------------------------
   QR CODE GENERATOR
----------------------------- */

function switchQRMode(mode) {
    const generateBox = $("qr-generate-box");
    const scanBox = $("qr-scan-box");

    const generateButton = $("qr-mode-gen");
    const scanButton = $("qr-mode-scan");

    if (mode === "generate") {
        generateBox?.classList.remove("hidden");
        scanBox?.classList.add("hidden");

        generateButton?.classList.add("bg-white", "dark:bg-slate-800", "shadow-sm");
        scanButton?.classList.remove("bg-white", "dark:bg-slate-800", "shadow-sm");

        stopScanner();
    } else {
        generateBox?.classList.add("hidden");
        scanBox?.classList.remove("hidden");

        scanButton?.classList.add("bg-white", "dark:bg-slate-800", "shadow-sm");
        generateButton?.classList.remove("bg-white", "dark:bg-slate-800", "shadow-sm");
    }
}

function generateQR() {
    const input = $("qr-input");
    const container = $("qrcode-container");

    if (!input || !container || !window.QRCode) return;

    const value = input.value.trim();

    container.innerHTML = "";

    if (!value) return;

    qrCodeInstance = new QRCode(container, {
        text: value,
        width: 200,
        height: 200,
        colorDark: "#111827",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });
}

function downloadQR() {
    const container = $("qrcode-container");

    if (!container) return;

    const canvas = container.querySelector("canvas");
    const image = container.querySelector("img");

    let url = "";

    if (canvas) {
        url = canvas.toDataURL("image/png");
    } else if (image) {
        url = image.src;
    }

    if (!url) {
        showToast(currentLang === "km"
            ? "សូមបង្កើត QR ជាមុនសិន"
            : "Generate a QR code first");
        return;
    }

    const link = document.createElement("a");
    link.href = url;
    link.download = "aether-qr-code.png";

    document.body.appendChild(link);
    link.click();
    link.remove();
}

/* -----------------------------
   QR SCANNER
----------------------------- */

async function startScanner() {
    if (!window.Html5Qrcode) {
        showToast("QR scanner library unavailable");
        return;
    }

    if (!html5QrCode) {
        html5QrCode = new Html5Qrcode("qr-reader");
    }

    try {
        $("btn-start-scan")?.classList.add("hidden");

        await html5QrCode.start(
            { facingMode: "environment" },
            {
                fps: 10,
                qrbox: {
                    width: 230,
                    height: 230
                }
            },
            (decodedText) => {
                $("qr-scanned-text").textContent = decodedText;
                $("qr-scan-result")?.classList.remove("hidden");

                showToast(currentLang === "km"
                    ? "ស្កេន QR បានជោគជ័យ"
                    : "QR scanned successfully");

                stopScanner();
            },
            () => {}
        );

        $("btn-stop-scan")?.classList.remove("hidden");
    } catch (error) {
        console.error(error);

        $("btn-start-scan")?.classList.remove("hidden");

        showToast(currentLang === "km"
            ? "មិនអាចបើកកាមេរ៉ាបានទេ សូមអនុញ្ញាត Camera"
            : "Cannot access camera. Please allow camera permission.");
    }
}

async function stopScanner() {
    if (!html5QrCode) {
        $("btn-start-scan")?.classList.remove("hidden");
        $("btn-stop-scan")?.classList.add("hidden");
        return;
    }

    try {
        if (html5QrCode.isScanning) {
            await html5QrCode.stop();
        }
    } catch (error) {
        console.warn("Scanner stop:", error);
    }

    $("btn-start-scan")?.classList.remove("hidden");
    $("btn-stop-scan")?.classList.add("hidden");
}

/* -----------------------------
   RANDOM PICKER
----------------------------- */

function getRandomItems() {
    const text = $("random-list")?.value || "";

    return text
        .split(/\r?\n/)
        .map(item => item.trim())
        .filter(Boolean);
}

function updateRandomCount() {
    const items = getRandomItems();
    const count = $("random-count");

    if (count) {
        count.textContent = currentLang === "km"
            ? `សរុប៖ ${items.length} ជម្រើស`
            : `Total: ${items.length} choices`;
    }
}

function pickRandom() {
    const items = getRandomItems();

    if (!items.length) {
        showToast(currentLang === "km"
            ? "សូមបញ្ចូលឈ្មោះ ឬជម្រើសជាមុនសិន"
            : "Please enter some choices first");
        return;
    }

    const winnerElement = $("random-winner");
    const icon = $("random-wheel-icon");

    if (!winnerElement) return;

    winnerElement.textContent =
        currentLang === "km" ? "កំពុងជ្រើសរើស..." : "Picking...";

    icon?.classList.add("animate-spin");

    let counter = 0;

    const interval = setInterval(() => {
        const randomItem = items[
            Math.floor(Math.random() * items.length)
        ];

        winnerElement.textContent = randomItem;
        counter++;

        if (counter >= 15) {
            clearInterval(interval);

            const winner = items[
                Math.floor(Math.random() * items.length)
            ];

            winnerElement.textContent = winner;

            icon?.classList.remove("animate-spin");

            showToast(currentLang === "km"
                ? "បានជ្រើសរើសរួចរាល់!"
                : "Winner selected!");
        }
    }, 100);
}

/* -----------------------------
   COPY TEXT
----------------------------- */

async function copyText(text) {
    if (!text) return;

    try {
        await navigator.clipboard.writeText(String(text));

        showToast(currentLang === "km"
            ? "បានចម្លងរួចរាល់!"
            : "Copied successfully!");
    } catch (error) {
        const textarea = document.createElement("textarea");

        textarea.value = String(text);
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";

        document.body.appendChild(textarea);
        textarea.select();

        try {
            document.execCommand("copy");

            showToast(currentLang === "km"
                ? "បានចម្លងរួចរាល់!"
                : "Copied successfully!");
        } catch {
            showToast("Copy failed");
        }

        textarea.remove();
    }
}

/* -----------------------------
   ABOUT PAGE
----------------------------- */

function renderAbout() {
    const description = $("about-description");

    if (!description) return;

    if (currentLang === "km") {
        description.innerHTML = `
            <p class="font-bold mb-2">AETHER LIVE UTILITY</p>
            <p class="mb-2">
                ជាប្រអប់ឧបករណ៍ Web App ឥតគិតថ្លៃ
                ដែលផ្តល់មុខងារមានប្រយោជន៍ជាច្រើន។
            </p>
            <p class="mb-2">
                មុខងារ៖ ពិនិត្យ Link វីដេអូ,
                បង្កើតអក្សរស្អាត, តារានិករ,
                គណនាអាយុ, ប្តូរប្រាក់,
                ហាងឆេងលោហៈ, QR Code និង Random Picker។
            </p>
            <p class="mb-2">
                កម្មវិធីនេះមិនគិតថ្លៃសេវាប្រើប្រាស់ទេ។
            </p>
            <p class="font-semibold">ទំនាក់ទំនង Admin</p>
        `;
    } else {
        description.innerHTML = `
            <p class="font-bold mb-2">AETHER LIVE UTILITY</p>
            <p class="mb-2">
                A free web-based toolbox with useful everyday utilities.
            </p>
            <p class="mb-2">
                Tools include Video Link Checker, Fancy Text,
                Zodiac, Age Calculator, Currency Converter,
                Metal Prices, QR Code and Random Picker.
            </p>
            <p class="mb-2">
                All tools are free to use.
            </p>
            <p class="font-semibold">Contact Administrator</p>
        `;
    }
}

/* -----------------------------
   LIVE CLOCK
----------------------------- */

function updateLiveClock() {
    const clock = $("live-clock");
    if (!clock) return;

    const now = new Date();

    clock.textContent =
        "LIVE • " +
        now.toLocaleTimeString(
            currentLang === "km" ? "km-KH" : "en-US",
            {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            }
        );
}

/* -----------------------------
   INITIALIZATION
----------------------------- */

function initializeApp() {
    applyTheme();
    applyLanguage();

    renderZodiacGrid();
    showZodiac(0);

    renderAbout();
    updateRandomCount();
    updateLiveClock();

    generateFancyText();
    generateQR();

    updateCurrencyFlags();

    // Start with a home screen
    goHome();

    // Refresh live data when tools are opened
    refreshIcons();

    // Load initial exchange rate
    fetchLiveRates();

    // Clock update
    setInterval(updateLiveClock, 1000);
}

/* -----------------------------
   EXPOSE FUNCTIONS
   For HTML inline onclick handlers
----------------------------- */

window.toggleLanguage = toggleLanguage;
window.toggleTheme = toggleTheme;

window.openTool = openTool;
window.goHome = goHome;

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

window.updateRandomCount = updateRandomCount;
window.pickRandom = pickRandom;

window.copyText = copyText;

/* -----------------------------
   START APP
----------------------------- */

document.addEventListener("DOMContentLoaded", initializeApp);
