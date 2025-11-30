// ============================
// 1. Dictionnaire de traductions
// ============================
const translations = {
  fr: {
    meta_title: "PTVEM – Prends Ta Vie En Main",

    nav_brand: "La marque",
    nav_drops: "Drops",
    nav_shop: "Boutique",

    hero_tagline: "PTVEM — PRENDS TA VIE EN MAIN",
    hero_title: "La marque qui te pousse<br />à construire ta croissance.",
    hero_subtitle:
      "Streetwear motivant pour ceux qui veulent passer à l’action, sortir de l’inaction et enclencher leur propre flux de croissance.",
    hero_btn_drop: "Voir le DROP 001",
    hero_btn_brand: "Découvrir la marque",

    brand_title: "LA MARQUE PTVEM",
    brand_desc:
      "PTVEM est une marque motivante qui t’aide à passer à l’action, à te discipliner et à enclencher ton propre flux de croissance.",
    brand_btn_mission: "Découvrir la mission →",

    drop_tag: "Drop 001",
    drop_title: "PTVEM Classic – Pull rose",
    drop_sub: "La première pièce officielle du mouvement PTVEM.",
    drop_text:
      "Un sweat minimaliste, doux et affirmé, pensé comme un rappel permanent : ta vie ne change que lorsque tu décides d’agir. Chaque pièce est liée à une identité numérique via un QR-code et un code unique.",
    drop_chip_unisex: "Unisexe",
    drop_chip_color: "Couleur : rose poudré",
    drop_chip_qr: "QR + ID unique",
    drop_chip_sizes: "S–XL",
    drop_btn_collection: "Voir la collection complète",
    drop_btn_shop: "Accéder à la boutique",

    qr_title: "SYSTÈME QR PTVEM",
    qr_text:
      "Chaque pièce PTVEM possède une identité numérique : un QR unique par collection et un code unique sur ton vêtement. C’est ton lien direct avec le mouvement.",
    qr_step1:
      "<strong>Tu scannes le QR au col.</strong><br />Le même pour toute la collection (ex : DROP 001).",
    qr_step2:
      "<strong>Tu entres ton ID unique.</strong><br />Le code imprimé sous le QR (ex : 501) identifie ta pièce.",
    qr_step3:
      "<strong>Tu accèdes à ton espace PTVEM.</strong><br />Page authentifiée avec ton produit, ton drop et le mouvement derrière.",
    qr_footnote:
      "1 QR par collection · 1 ID unique par pièce · 1 histoire personnelle derrière chaque vêtement.",

    manifest_kicker: "MANIFESTE",
    manifest_title: "Manifeste de vie PTVEM",
    manifest_sub:
      "La philosophie derrière la marque : grandir en faisant grandir les autres.",
    manifest_quote: "« Aider les autres à améliorer leur vie. »",
    manifest_quote_footer: "— GHANGA MOUCKELA BREXE JUNIOR",
    manifest_pillar1:
      "<strong>S’améliorer soi-même</strong><br />travailler sa discipline, transformer ses échecs en leçons et incarner les valeurs que l’on veut voir chez les autres.",
    manifest_pillar2:
      "<strong>Transmettre et créer</strong><br />partager ce que l’on apprend et développer des projets qui facilitent la vie des autres.",
    manifest_pillar3:
      "<strong>Encourager et élever</strong><br />donner de la force, croire au potentiel de chacun et laisser derrière soi des gens plus forts.",
    manifest_btn_read: "Lire le manifeste complet",
    manifest_btn_download: "Télécharger le manifeste en PDF",

    join_kicker: "COMMUNAUTÉ",
    join_title: "Rejoins le mouvement PTVEM",
    join_text:
      "Motivation, drops, coulisses, rappels pour passer à l’action. Une communauté qui avance dans la même direction que toi.",
    join_card_title: "PTVEM – Canal Telegram",
    join_card_sub:
      "Reçois les annonces, les drops et des messages de croissance.",
    join_btn: "Rejoindre",
    join_footnote:
      "Ton vêtement est un rappel visuel. La communauté est un rappel quotidien.",

    footer_1: "© 2025 PTVEM — Prends ta vie en main.",
    footer_2: "Conçu pour celles et ceux qui veulent grandir.",
  },

  en: {
    meta_title: "PTVEM – Take Your Life into Your Own Hands",

    nav_brand: "The brand",
    nav_drops: "Drops",
    nav_shop: "Shop",

    hero_tagline: "PTVEM — TAKE YOUR LIFE INTO YOUR OWN HANDS",
    hero_title: "The brand that pushes you<br />to build your own growth.",
    hero_subtitle:
      "Motivational streetwear for those who want to take action, escape inaction and trigger their own flow of growth.",
    hero_btn_drop: "See DROP 001",
    hero_btn_brand: "Discover the brand",

    brand_title: "THE PTVEM BRAND",
    brand_desc:
      "PTVEM is a motivating brand that helps you take action, build discipline and trigger your own growth flow.",
    brand_btn_mission: "Discover the mission →",

    drop_tag: "Drop 001",
    drop_title: "PTVEM Classic – Pink sweatshirt",
    drop_sub: "The first official piece of the PTVEM movement.",
    drop_text:
      "A minimalist, soft and bold sweatshirt, designed as a permanent reminder: your life only changes when you decide to act. Each piece is linked to a digital identity through a QR code and a unique ID.",
    drop_chip_unisex: "Unisex",
    drop_chip_color: "Color: dusty pink",
    drop_chip_qr: "QR + unique ID",
    drop_chip_sizes: "S–XL",
    drop_btn_collection: "View full collection",
    drop_btn_shop: "Go to shop",

    qr_title: "PTVEM QR SYSTEM",
    qr_text:
      "Each PTVEM piece has a digital identity: one QR code per collection and one unique ID on your garment. It’s your direct link to the movement.",
    qr_step1:
      "<strong>Scan the QR on the neck.</strong><br />The same for the whole collection (e.g. DROP 001).",
    qr_step2:
      "<strong>Enter your unique ID.</strong><br />The code printed under the QR (e.g. 501) identifies your piece.",
    qr_step3:
      "<strong>Access your PTVEM space.</strong><br />An authenticated page with your product, your drop and the movement behind it.",
    qr_footnote:
      "1 QR per collection · 1 unique ID per piece · 1 personal story behind every garment.",

    manifest_kicker: "MANIFESTO",
    manifest_title: "PTVEM Life Manifesto",
    manifest_sub:
      "The philosophy behind the brand: growing by helping others grow.",
    manifest_quote: "“Helping others improve their lives.”",
    manifest_quote_footer: "— GHANGA MOUCKELA BREXE JUNIOR",
    manifest_pillar1:
      "<strong>Improve yourself first</strong><br />work on your discipline, turn failures into lessons and embody the values you want to see in others.",
    manifest_pillar2:
      "<strong>Share and create</strong><br />share what you learn and build projects that make other people's lives easier.",
    manifest_pillar3:
      "<strong>Encourage and uplift</strong><br />give strength, believe in each person’s potential and leave behind people who are stronger than you.",
    manifest_btn_read: "Read the full manifesto",
    manifest_btn_download: "Download manifesto (PDF)",

    join_kicker: "COMMUNITY",
    join_title: "Join the PTVEM movement",
    join_text:
      "Motivation, drops, behind the scenes, reminders to take action. A community moving in the same direction as you.",
    join_card_title: "PTVEM – Telegram channel",
    join_card_sub: "Receive announcements, drops and growth messages.",
    join_btn: "Join",
    join_footnote:
      "Your garment is a visual reminder. The community is your daily reminder.",

    footer_1: "© 2025 PTVEM — Take your life into your own hands.",
    footer_2: "Designed for those who want to grow.",
  },

  ru: {
    meta_title: "PTVEM – Возьми свою жизнь в свои руки",

    nav_brand: "О бренде",
    nav_drops: "Дропы",
    nav_shop: "Магазин",

    hero_tagline: "PTVEM — ВОЗЬМИ СВОЮ ЖИЗНЬ В СВОИ РУКИ",
    hero_title:
      "Бренд, который подталкивает тебя<br />расти и строить свою жизнь.",
    hero_subtitle:
      "Мотивирующий streetwear для тех, кто хочет действовать, выйти из бездействия и запустить свой поток роста.",
    hero_btn_drop: "Посмотреть DROP 001",
    hero_btn_brand: "Узнать о бренде",

    brand_title: "БРЕНД PTVEM",
    brand_desc:
      "PTVEM — это мотивирующий бренд, который помогает тебе действовать, прокачивать дисциплину и запускать свой собственный рост.",
    brand_btn_mission: "Узнать миссию →",

    drop_tag: "Drop 001",
    drop_title: "PTVEM Classic – розовый свитшот",
    drop_sub: "Первая официальная вещь движения PTVEM.",
    drop_text:
      "Минималистичный, мягкий и уверенный свитшот, созданный как постоянное напоминание: твоя жизнь меняется только тогда, когда ты решаешь действовать. У каждой вещи есть цифровая идентичность через QR-код и уникальный ID.",
    drop_chip_unisex: "Унисекс",
    drop_chip_color: "Цвет: пыльно-розовый",
    drop_chip_qr: "QR + уникальный ID",
    drop_chip_sizes: "S–XL",
    drop_btn_collection: "Смотреть всю коллекцию",
    drop_btn_shop: "Перейти в магазин",

    qr_title: "QR-СИСТЕМА PTVEM",
    qr_text:
      "У каждой вещи PTVEM есть цифровая идентичность: один QR-код на коллекцию и один уникальный ID на твоей одежде. Это твоя прямая связь с движением.",
    qr_step1:
      "<strong>Сканируешь QR на воротнике.</strong><br />Один и тот же для всей коллекции (например, DROP 001).",
    qr_step2:
      "<strong>Вводишь свой уникальный ID.</strong><br />Код под QR (например, 501) идентифицирует именно твою вещь.",
    qr_step3:
      "<strong>Заходишь в своё пространство PTVEM.</strong><br />Страница с твоим продуктом, дропом и историей движения.",
    qr_footnote:
      "1 QR на коллекцию · 1 уникальный ID на вещь · 1 личная история за каждой одеждой.",

    manifest_kicker: "МАНИФЕСТ",
    manifest_title: "Жизненный манифест PTVEM",
    manifest_sub: "Философия бренда: расти самому, помогая расти другим.",
    manifest_quote: "«Помогать другим улучшать их жизнь.»",
    manifest_quote_footer: "— GHANGA MOUCKELA BREXE JUNIOR",
    manifest_pillar1:
      "<strong>Сначала развивай себя</strong><br />прокачивай дисциплину, превращай ошибки в уроки и воплощай те ценности, которые хочешь видеть в других.",
    manifest_pillar2:
      "<strong>Делись и создавай</strong><br />делись тем, что узнаёшь, и создавай проекты, которые упрощают жизнь людям.",
    manifest_pillar3:
      "<strong>Поддерживай и поднимай</strong><br />давай людям силу, верь в их потенциал и оставляй после себя более сильных людей.",
    manifest_btn_read: "Читать полный манифест",
    manifest_btn_download: "Скачать манифест (PDF)",

    join_kicker: "СООБЩЕСТВО",
    join_title: "Присоединяйся к движению PTVEM",
    join_text:
      "Мотивация, дропы, закулисье, напоминания действовать. Сообщество людей, которые двигаются в том же направлении, что и ты.",
    join_card_title: "PTVEM – канал в Telegram",
    join_card_sub: "Получай анонсы, новые дропы и сообщения о росте.",
    join_btn: "Вступить",
    join_footnote:
      "Одежда — это визуальное напоминание. Сообщество — твоё ежедневное напоминание.",

    footer_1: "© 2025 PTVEM — Возьми свою жизнь в свои руки.",
    footer_2: "Создано для тех, кто хочет расти.",
  },
};

// ============================
// 2. Application de la langue
// ============================
function applyLanguage(lang) {
  const dict = translations[lang] || translations["fr"];

  document.documentElement.lang = lang;
  if (dict.meta_title) {
    document.title = dict.meta_title;
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const value = dict[key];
    if (!value) return;
    // On utilise innerHTML pour garder les <br> et <strong>
    el.innerHTML = value;
  });

  // Highlight bouton actif
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.lang === lang);
  });

  localStorage.setItem("ptvem_lang", lang);
}

// ============================
// 3. Init au chargement
// ============================
function detectInitialLang() {
  const saved = localStorage.getItem("ptvem_lang");
  if (saved && translations[saved]) return saved;

  const browser = (navigator.language || navigator.userLanguage || "fr")
    .slice(0, 2)
    .toLowerCase();

  if (browser === "fr") return "fr";
  if (browser === "en") return "en";
  if (browser === "ru") return "ru";
  return "fr";
}

document.addEventListener("DOMContentLoaded", () => {
  const initialLang = detectInitialLang();
  applyLanguage(initialLang);

  // Gestion clic sur les boutons de langue
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      applyLanguage(lang);
    });
  });
});

// petit exemple : scroll vers "La marque" quand on clique La marque dans le header
document.querySelectorAll(".nav-link").forEach((btn) => {
  btn.addEventListener("click", () => {
    const brandSection = document.getElementById("brand");
    if (brandSection) {
      brandSection.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Scroll smooth depuis le header
document.querySelectorAll("[data-scroll]").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetSelector = link.getAttribute("data-scroll");
    const target = document.querySelector(targetSelector);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Ancien comportement nav-link → vers #brand
document.querySelectorAll(".nav-link").forEach((btn) => {
  btn.addEventListener("click", () => {
    const brandSection = document.getElementById("brand");
    if (brandSection) {
      brandSection.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// 1. Marquer la page comme chargée pour l'anim initiale
window.addEventListener("load", () => {
  document.body.classList.add("is-loaded");
});

// 2. IntersectionObserver pour les .reveal
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        // Si tu veux que ça se rejoue à chaque scroll, supprime la ligne suivante
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

reveals.forEach((el) => observer.observe(el));
