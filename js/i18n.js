const TEXTS = {
  en: {
    eyebrow: "✦ a gift for you ✦",
    tapTitle: "Tap to Begin",
    tapSub: "A little surprise awaits...",
    timerHint: "You have one minute to decide...",
    start: "Start",
    dontStart: "Don't Start",
    happyBirthday: "Happy Birthday, Koki!",
    happyBirthdayTr: "İyi ki doğdun, Koki!",
    wish: "May your year be full of magic ✨",
    captions: [
      "A moment to remember...",
      "Good times ✨",
      "Together always",
      "Pure joy",
      "Unforgettable",
      "The best memories",
      "Smiles & laughter",
      "Forever young",
      "Our story",
      "Golden days"
    ],
    threats: [
      { en: "Nice try, Koki... but the cats are watching. 🐱", tr: "Güzel deneme Koki... ama kediler izliyor. 🐱" },
      { en: "Error 404: 'Don't Start' button not found.", tr: "Hata 404: 'Başlama' düğmesi bulunamadı." },
      { en: "Even the stars say: press Start. ✨", tr: "Yıldızlar bile diyor ki: Başla'ya bas. ✨" },
      { en: "The cats brought lawyers. Press Start. ⚖️🐱", tr: "Kediler avukat getirdi. Başla'ya bas. ⚖️🐱" },
      { en: "The cake is getting cold, Koki. 🎂", tr: "Pasta soğuyor Koki. 🎂" },
      { en: "Last chance before the cats take over. 😼", tr: "Kediler ele geçirmeden son şans. 😼" }
    ]
  },
  tr: {
    eyebrow: "✦ senin için bir hediye ✦",
    tapTitle: "Başlamak için dokun",
    tapSub: "Küçük bir sürpriz seni bekliyor...",
    timerHint: "Karar vermek için bir dakikan var...",
    start: "Başla",
    dontStart: "Başlama",
    happyBirthday: "Happy Birthday, Koki!",
    happyBirthdayTr: "İyi ki doğdun, Koki!",
    wish: "Yılın sihirle dolu olsun ✨",
    captions: [
      "Unutulmaz bir an...",
      "Güzel zamanlar ✨",
      "Her zaman birlikte",
      "Saf mutluluk",
      "Unutulmaz",
      "En güzel anılar",
      "Gülümsemeler",
      "Her zaman genç",
      "Hikayemiz",
      "Altın günler"
    ],
    threats: [
      { en: "Nice try, Koki... but the cats are watching. 🐱", tr: "Güzel deneme Koki... ama kediler izliyor. 🐱" },
      { en: "Error 404: 'Don't Start' button not found.", tr: "Hata 404: 'Başlama' düğmesi bulunamadı." },
      { en: "Even the stars say: press Start. ✨", tr: "Yıldızlar bile diyor ki: Başla'ya bas. ✨" },
      { en: "The cats brought lawyers. Press Start. ⚖️🐱", tr: "Kediler avukat getirdi. Başla'ya bas. ⚖️🐱" },
      { en: "The cake is getting cold, Koki. 🎂", tr: "Pasta soğuyor Koki. 🎂" },
      { en: "Last chance before the cats take over. 😼", tr: "Kediler ele geçirmeden son şans. 😼" }
    ]
  }
};

let currentLang = navigator.language.startsWith("tr") ? "tr" : "en";

function t(key) {
  return TEXTS[currentLang][key] ?? TEXTS.en[key] ?? key;
}

function setLang(lang) {
  currentLang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (TEXTS[lang][key]) el.textContent = TEXTS[lang][key];
  });
  document.getElementById("lang-en").classList.toggle("lang-active", lang === "en");
  document.getElementById("lang-tr").classList.toggle("lang-active", lang === "tr");
}

function getCaptions() { return TEXTS[currentLang].captions; }
function getThreats() { return TEXTS[currentLang].threats; }