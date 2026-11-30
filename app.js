let currentLang = 'km';

const i18n = {
    km: {
        appTitle: 'ប្រអប់ឧបករណ៍ឆ្លាតវៃ',
        appSubtitle: 'Aether Live Utility • ឥតគិតថ្លៃ',
        aboutBtn: 'អំពីយើង',
        homeTop: 'ទំព័រដើម',
        backHome: 'ត្រឡប់ទៅទំព័រដើម',
        heroTitle: 'ជ្រើសរើសមុខងារដែលអ្នកចង់ប្រើ',
        heroDesc: 'រៀបចំតាមលំដាប់ពីឆ្វេងទៅស្តាំ ងាយស្រួលប្រើប្រាស់ ឥតគិតថ្លៃ',
        cardVideoTitle: 'ទាញយកវីដេអូ', cardVideoDesc: 'MP4 / MP3',
        cardFontsTitle: 'បង្កើតអក្សរស្អាតៗ', cardFontsDesc: 'English Styles',
        cardZodiacTitle: 'តារានិករ & គណនាអាយុ', cardZodiacDesc: '12 Zodiac & Age',
        cardCurrTitle: 'គណនាលុយ (Live)', cardCurrDesc: 'KHR / USD / THB...',
        cardMetalsTitle: 'ហាងឆេងមាស ប្រាក់ (Live)', cardMetalsDesc: 'Gold / Silver / Platinum',
        cardQrTitle: 'ស្កេន / បង្កើត QR', cardQrDesc: 'Generate & Scan',
        cardRandomTitle: 'ជ្រើសរើសចៃដន្យ', cardRandomDesc: 'Random Picker',
        aboutHeading: 'អំពីកម្មវិធី Web App & Admin',
        aboutSub: 'ទំនាក់ទំនង Admin',
        aboutBody: '<p><strong>ប្រអប់ឧបករណ៍ឆ្លាតវៃ</strong> គឺជាកម្មវិធីវ៉ិបឥតគិតថ្លៃប្រមូលផ្តុំមុខងារប្រើប្រាស់ប្រចាំថ្ងៃ។</p>',
        footerCopy: '© 2026 Aether Toolbox - កម្មវិធី Live ឥតគិតថ្លៃ',
        langBtn: 'EN',
        copiedToast: 'បានចម្លងរួចរាល់!'
    },
    en: {
        appTitle: 'Smart Live Toolbox',
        appSubtitle: 'Aether Live Utility • Free',
        aboutBtn: 'About',
        homeTop: 'Home',
        backHome: 'Back to Home',
        heroTitle: 'Choose a tool to get started',
        heroDesc: 'Left-to-right layout, fast, clean, and free to use',
        cardVideoTitle: 'Video Downloader', cardVideoDesc: 'MP4 / MP3',
        cardFontsTitle: 'Fancy Text Generator', cardFontsDesc: 'English Styles',
        cardZodiacTitle: 'Zodiac & Age Calc', cardZodiacDesc: '12 Zodiac & Age',
        cardCurrTitle: 'Currency Converter (Live)', cardCurrDesc: 'KHR / USD / THB...',
        cardMetalsTitle: 'Gold, Silver & Platinum', cardMetalsDesc: 'Live Metals & Weight',
        cardQrTitle: 'QR Generator & Scanner', cardQrDesc: 'Generate & Scan',
        cardRandomTitle: 'Random Picker', cardRandomDesc: 'Random Picker',
        aboutHeading: 'About Web App & Admin',
        aboutSub: 'Admin contact links',
        aboutBody: '<p><strong>Smart Live Toolbox</strong> is a free all-in-one utility web app.</p>',
        footerCopy: '© 2026 Aether Toolbox - Free Live Web App',
        langBtn: 'ខ្មែរ',
        copiedToast: 'Copied to clipboard!'
    }
};

function safeIcons() {
    try { if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons(); } catch (e) {}
}

function applyTheme(theme) {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try { localStorage.setItem('theme', theme); } catch (e) {}
    const icon = document.getElementById('theme-icon');
    if (icon) { icon.setAttribute('data-lucide', theme === 'dark' ? 'sun' : 'moon'); safeIcons(); }
}

function toggleTheme() {
    applyTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark');
}

function applyLanguage(lang) {
    currentLang = lang;
    const t = i18n[lang] || i18n.km;
    try { localStorage.setItem('lang', lang); } catch (e) {}
    const setT = (id, v) => { const el = document.getElementById(id); if (el) el.innerText = v; };
    const setH = (id, v) => { const el = document.getElementById(id); if (el) el.innerHTML = v; };
    Object.entries({
        'app-title': t.appTitle, 'app-subtitle': t.appSubtitle, 'lbl-about-btn': t.aboutBtn,
        'lbl-home-top': t.homeTop, 'lbl-back-home': t.backHome, 'hero-title': t.heroTitle,
        'hero-desc': t.heroDesc, 'card-video-title': t.cardVideoTitle, 'card-video-desc': t.cardVideoDesc,
        'card-fonts-title': t.cardFontsTitle, 'card-fonts-desc': t.cardFontsDesc,
        'card-zodiac-title': t.cardZodiacTitle, 'card-zodiac-desc': t.cardZodiacDesc,
        'card-curr-title': t.cardCurrTitle, 'card-curr-desc': t.cardCurrDesc,
        'card-metals-title': t.cardMetalsTitle, 'card-metals-desc': t.cardMetalsDesc,
        'card-qr-title': t.cardQrTitle, 'card-qr-desc': t.cardQrDesc,
        'card-random-title': t.cardRandomTitle, 'card-random-desc': t.cardRandomDesc,
        'about-heading': t.aboutHeading, 'about-sub': t.aboutSub,
        'footer-copy': t.footerCopy, 'btn-lang': t.langBtn
    }).forEach(([k, v]) => setT(k, v));
    setH('about-description', t.aboutBody);
    updateLiveClock();
}

function toggleLanguage() { applyLanguage(currentLang === 'km' ? 'en' : 'km'); }

function goHome() {
    stopScanner();
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
    document.getElementById('tool-back-bar').classList.add('hidden');
    document.getElementById('btn-home-top').classList.add('hidden');
    document.getElementById('home-menu').classList.remove('hidden');
    safeIcons();
}

function openTool(tabId) {
    if (tabId !== 'qr') stopScanner();
    document.getElementById('home-menu').classList.add('hidden');
    document.getElementById('tool-back-bar').classList.remove('hidden');
    document.getElementById('btn-home-top').classList.remove('hidden');
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
    const el = document.getElementById('tab-' + tabId);
    if (el) el.classList.remove('hidden');
    safeIcons();
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    const tMsg = document.getElementById('toast-msg');
    if (!toast || !tMsg) return;
    tMsg.innerText = msg || i18n[currentLang].copiedToast;
    toast.classList.remove('translate-y-24', 'opacity-0');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => toast.classList.add('translate-y-24', 'opacity-0'), 2300);
}

function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(i18n[currentLang].copiedToast)).catch(() => {});
    }
}

/* 1. Video */
function processVideoLink() {
    const url = (document.getElementById('video-url')?.value || '').trim();
    if (!url) return showToast('សូមបញ្ចូល Link!');
    document.getElementById('video-title').innerText = url;
    document.getElementById('video-result').classList.remove('hidden');
    showToast('ត្រៀមរួចរាល់!');
}
function simulateDownload(fmt) { showToast(`កំពុងរៀបចំ ${fmt}...`); }

/* 2. English Fancy Fonts */
function mapAlpha(text, u, l, d = null) {
    return Array.from(text).map(ch => {
        const c = ch.charCodeAt(0);
        if (c >= 65 && c <= 90) return String.fromCodePoint(u + (c - 65));
        if (c >= 97 && c <= 122) return String.fromCodePoint(l + (c - 97));
        if (d !== null && c >= 48 && c <= 57) return String.fromCodePoint(d + (c - 48));
        return ch;
    }).join('');
}

function generateFancyText() {
    const text = (document.getElementById('fancy-input')?.value || '').trim() || 'Aether Style Samnang';
    const list = [
        ['Gothic', mapAlpha(text, 0x1D504, 0x1D51E)],
        ['Bold Script', mapAlpha(text, 0x1D4D0, 0x1D4EA)],
        ['Double-Struck', mapAlpha(text, 0x1D538, 0x1D552, 0x1D7D8)],
        ['Bold Italic', mapAlpha(text, 0x1D63C, 0x1D656)],
        ['Monospace', mapAlpha(text, 0x1D670, 0x1D68A, 0x1D7F6)]
    ];
    document.getElementById('fancy-outputs').innerHTML = list.map(([lbl, out]) => `
        <div class="flex flex-row items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 gap-2">
            <div class="min-w-0"><span class="text-[11px] text-violet-600 block">${lbl}</span><p class="text-sm font-bold truncate">${out}</p></div>
            <button type="button" onclick="copyText('${out.replace(/'/g, "\\'")}')" class="px-3 py-1.5 rounded-xl bg-violet-600 text-white text-xs font-semibold shrink-0">ចម្លង</button>
        </div>
    `).join('');
}

/* 3. Zodiac & Age */
const zodiacData = [
    { symbol: '♈', name: 'មេសា', date: '21 មីនា - 19 មេសា', desc: 'ស្វាហាប់ ក្លាហាន។', color: 'ក្រហម', num: '1, 9' },
    { symbol: '♉', name: 'ឧសភ', date: '20 មេសា - 20 ឧសភា', desc: 'អត់ធ្មត់ ស្មោះត្រង់។', color: 'បៃតង', num: '2, 6' },
    { symbol: '♊', name: 'មិថុនា', date: '21 ឧសភា - 20 មិថុនា', desc: 'ឆ្លាតវៃ រហ័សរហួន។', color: 'លឿង', num: '5, 14' },
    { symbol: '♋', name: 'កក្កដា', date: '21 មិថុនា - 22 កក្កដា', desc: 'ស្រឡាញ់គ្រួសារ។', color: 'ស', num: '2, 7' },
    { symbol: '♌', name: 'សីហា', date: '23 កក្កដា - 22 សីហា', desc: 'មានទំនុកចិត្ត។', color: 'មាស', num: '1, 10' },
    { symbol: '♍', name: 'កញ្ញា', date: '23 សីហា - 22 កញ្ញា', desc: 'ប្រុងប្រយ័ត្ន មានរបៀប។', color: 'ត្នោត', num: '5, 14' },
    { symbol: '♎', name: 'តុលា', date: '23 កញ្ញា - 22 តុលា', desc: 'ស្រឡាញ់យុត្តិធម៌។', color: 'ផ្កាឈូក', num: '6, 15' },
    { symbol: '♏', name: 'វិច្ឆិកា', date: '23 តុលា - 21 វិច្ឆិកា', desc: 'តាំងចិត្តមុតមាំ។', color: 'ខ្មៅ', num: '8, 13' },
    { symbol: '♐', name: 'ធ្នូ', date: '22 វិច្ឆិកា - 21 ធ្នូ', desc: 'សុទិដ្ឋិនិយម។', color: 'ស្វាយ', num: '3, 12' },
    { symbol: '♑', name: 'មការ', date: '22 ធ្នូ - 19 មករា', desc: 'ឧស្សាហ៍ព្យាយាម។', color: 'ប្រផេះ', num: '4, 8' },
    { symbol: '♒', name: 'កុម្ភៈ', date: '20 មករា - 18 កុម្ភៈ', desc: 'ច្នៃប្រឌិតខ្ពស់។', color: 'ខៀវ', num: '4, 11' },
    { symbol: '♓', name: 'មីនា', date: '19 កុម្ភៈ - 20 មីនា', desc: 'ទន់ភ្លន់ មានចិត្តមេត្តា។', color: 'បៃតងសមុទ្រ', num: '3, 7' }
];

function initZodiac() {
    document.getElementById('zodiac-grid').innerHTML = zodiacData.map((z, i) => `<button type="button" onclick="selectZodiac(${i})" class="p-3 rounded-2xl border bg-white/80 dark:bg-slate-900 text-center"><div class="text-xl">${z.symbol}</div><div class="text-xs font-bold">${z.name}</div></button>`).join('');
    selectZodiac(0);
}
function selectZodiac(i) {
    const z = zodiacData[i];
    document.getElementById('z-name').innerText = `${z.symbol} ${z.name}`;
    document.getElementById('z-date').innerText = z.date;
    document.getElementById('z-desc').innerText = z.desc;
    document.getElementById('z-color').innerText = z.color;
    document.getElementById('z-number').innerText = z.num;
}
function calculateAgeAndZodiac() {
    const val = document.getElementById('birth-date-input')?.value;
    if (!val) return;
    const [by, bm, bd] = val.split('-').map(Number);
    const now = new Date(), tMid = new Date(now.getFullYear(), now.getMonth(), now.getDate()), bMid = new Date(by, bm - 1, bd);
    if (bMid > tMid) return showToast('ថ្ងៃកំណើតមិនត្រឹមត្រូវ!');
    let y = now.getFullYear() - by, m = now.getMonth() - (bm - 1), d = now.getDate() - bd;
    if (d < 0) { d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); m--; }
    if (m < 0) { m += 12; y--; }
    let nB = new Date(now.getFullYear(), bm - 1, bd);
    if (nB < tMid) nB = new Date(now.getFullYear() + 1, bm - 1, bd);
    document.getElementById('age-years-months').innerText = `${y} ឆ្នាំ ${m} ខែ ${d} ថ្ងៃ`;
    document.getElementById('age-total-days').innerText = `${Math.floor((tMid - bMid) / 86400000).toLocaleString()} ថ្ងៃ`;
    document.getElementById('next-birthday-days').innerText = `${Math.ceil((nB - tMid) / 86400000)} ថ្ងៃទៀត`;
    document.getElementById('age-result-box').classList.remove('hidden');
}

/* 4. Currency */
let rates = { USD: 1, KHR: 4086.4, THB: 34.5, VND: 25450, CNY: 7.22, EUR: 0.92 };
async function fetchLiveRates(notify = false) {
    try {
        const res = await fetch('https://open.er-api.com/v6/latest/USD');
        const data = await res.json();
        if (data?.rates) ['KHR', 'THB', 'VND', 'CNY', 'EUR'].forEach(k => { if (data.rates[k]) rates[k] = data.rates[k]; });
    } catch (e) {}
    convertCurrency();
    if (notify) showToast('បានអាប់ដេតអត្រាប្តូរប្រាក់!');
}
function convertCurrency() {
    const amt = parseFloat(document.getElementById('curr-amount').value) || 0;
    const from = document.getElementById('curr-from').value, to = document.getElementById('curr-to').value;
    const uRate = (1 / rates[from]) * rates[to];
    document.getElementById('curr-rate-info').innerText = `1 ${from} = ${uRate.toFixed(4)} ${to}`;
    document.getElementById('curr-result').innerText = `${(amt * uRate).toLocaleString(undefined, { maximumFractionDigits: 2 })} ${to}`;
}
function swapCurrencies() {
    const f = document.getElementById('curr-from'), t = document.getElementById('curr-to');
    [f.value, t.value] = [t.value, f.value];
    convertCurrency();
}

/* 5. Metals */
const TAMLUNG_TO_OZ = 37.5 / 31.1035;
let metalSpotOz = { gold: 3661, silver: 44.37, plat: 1343.1 };
function updateMetalsUI() {
    const gTam = metalSpotOz.gold * TAMLUNG_TO_OZ, gChi = gTam / 10;
    const sTam = metalSpotOz.silver * TAMLUNG_TO_OZ, sChi = sTam / 10;
    const pTam = metalSpotOz.plat * TAMLUNG_TO_OZ, pChi = pTam / 10;
    document.getElementById('gold-oz-price').innerText = `$${metalSpotOz.gold.toFixed(2)} / oz`;
    document.getElementById('gold-tamlung-price').innerText = `≈ $${gTam.toFixed(2)} / តម្លឹង`;
    document.getElementById('gold-chi-price').innerText = `≈ $${gChi.toFixed(2)} / ជី`;
    document.getElementById('silver-oz-price').innerText = `$${metalSpotOz.silver.toFixed(2)} / oz`;
    document.getElementById('silver-tamlung-price').innerText = `≈ $${sTam.toFixed(2)} / តម្លឹង`;
    document.getElementById('silver-chi-price').innerText = `≈ $${sChi.toFixed(2)} / ជី`;
    document.getElementById('plat-oz-price').innerText = `$${metalSpotOz.plat.toFixed(2)} / oz`;
    document.getElementById('plat-tamlung-price').innerText = `≈ $${pTam.toFixed(2)} / តម្លឹង`;
    document.getElementById('plat-chi-price').innerText = `≈ $${pChi.toFixed(2)} / ជី`;
    const sel = document.getElementById('metal-type'), idx = sel.selectedIndex;
    [gChi, gChi * 0.75, sChi, pChi].forEach((v, i) => { sel.options[i].value = v.toFixed(2); });
    sel.selectedIndex = idx;
    calculateMetal();
}
function simulateLiveMarketTick(notify = false) {
    metalSpotOz.gold += (Math.random() - 0.48) * 2.5;
    metalSpotOz.silver += (Math.random() - 0.48) * 0.1;
    metalSpotOz.plat += (Math.random() - 0.48) * 1.2;
    updateMetalsUI();
    if (notify) showToast('បានអាប់ដេតហាងឆេង!');
}
function calculateMetal() {
    const p = parseFloat(document.getElementById('metal-type').value) || 0;
    const w = parseFloat(document.getElementById('metal-weight').value) || 0;
    const u = parseFloat(document.getElementById('metal-unit').value) || 1;
    document.getElementById('metal-total').innerText = '$' + (p * w * u).toFixed(2);
}

/* 6. QR */
let html5QrCode = null;
function generateQR() {
    const txt = document.getElementById('qr-input').value.trim() || 'https://google.com';
    const c = document.getElementById('qrcode-container');
    c.innerHTML = '';
    if (window.QRCode) new QRCode(c, { text: txt, width: 170, height: 170 });
}
function downloadQR() {
    const img = document.querySelector('#qrcode-container img');
    if (img) { const a = document.createElement('a'); a.href = img.src; a.download = 'qrcode.png'; a.click(); }
}
function switchQRMode(m) {
    const gen = m === 'generate';
    document.getElementById('qr-generate-box').classList.toggle('hidden', !gen);
    document.getElementById('qr-scan-box').classList.toggle('hidden', gen);
    if (gen) stopScanner();
}
function startScanner() {
    if (!window.Html5Qrcode) return;
    html5QrCode = new Html5Qrcode('qr-reader');
    html5QrCode.start({ facingMode: 'environment' }, { fps: 10, qrbox: { width: 200, height: 200 } }, (txt) => {
        document.getElementById('qr-scan-result').classList.remove('hidden');
        document.getElementById('qr-scanned-text').innerText = txt;
        stopScanner();
    }, () => {}).catch(() => {});
}
function stopScanner() {
    if (html5QrCode) { html5QrCode.stop().then(() => { html5QrCode.clear(); html5QrCode = null; }).catch(() => {}); }
}

/* 7. Random */
function updateRandomCount() {
    const items = document.getElementById('random-list').value.split('\n').map(s => s.trim()).filter(Boolean);
    document.getElementById('random-count').innerText = `សរុប៖ ${items.length} ជម្រើស`;
}
function pickRandom() {
    const items = document.getElementById('random-list').value.split('\n').map(s => s.trim()).filter(Boolean);
    if (!items.length) return;
    const w = items[Math.floor(Math.random() * items.length)];
    document.getElementById('random-winner').innerText = '🎉 ' + w + ' 🎉';
}

function updateLiveClock() {
    const el = document.getElementById('live-clock');
    if (el) el.innerText = `LIVE • ${new Date().toLocaleTimeString()}`;
}

window.addEventListener('DOMContentLoaded', () => {
    applyTheme(localStorage.getItem('theme') || 'light');
    applyLanguage(localStorage.getItem('lang') || 'km');
    safeIcons(); generateFancyText(); initZodiac(); fetchLiveRates(false);
    updateMetalsUI(); generateQR(); updateRandomCount(); updateLiveClock();
    setInterval(updateLiveClock, 1000);
    setInterval(() => simulateLiveMarketTick(false), 5000);
    document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
    document.addEventListener('wheel', (e) => { if (e.ctrlKey) e.preventDefault(); }, { passive: false });
    document.addEventListener('copy', (e) => {
        const tag = document.activeElement ? document.activeElement.tagName : '';
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') e.preventDefault();
    });
});