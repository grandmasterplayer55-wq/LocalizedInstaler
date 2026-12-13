"use strict";

/*
 * LocalizedInstaller configuration
 * Add real, tested installer URLs below before publishing.
 * Keep downloads on your own trusted HTTPS domain where possible.
 */
const DOWNLOADS = {
  windows: null, // Example: "https://downloads.example.com/LocalizedInstaller-Setup.exe"
  macos: null,   // Example: "https://downloads.example.com/LocalizedInstaller.dmg"
  linux: null    // Example: "https://downloads.example.com/LocalizedInstaller.AppImage"
};

const translations = {
  en: {
    navDownloads:"Downloads", navGuide:"How it works", navFaq:"FAQ", languageLabel:"Choose language",
    eyebrow:"VERSION 2.4.0 · OFFICIAL DOWNLOADS", heroTitle:'Your setup.<br><span>Your language.</span>',
    heroDescription:"Choose your platform and preferred language. Get the right package, with clear installation guidance every step of the way.",
    heroCta:"Explore downloads", learnMore:"Learn how it works", trust1:"Language-aware", trust2:"Platform-specific", trust3:"Clear instructions",
    sectionEyebrow:"GET STARTED", sectionTitle:"Choose your download.", sectionDescription:"Select a platform to see the available package and setup notes.",
    windowsDetail:"Windows 10 or later", macDetail:"macOS 12 or later", linuxDetail:"64-bit distributions", recommended:"RECOMMENDED PACKAGE",
    downloadButton:"Download installer", notConfigured:"Installer file not configured yet", integrityNote:"Only download installers from a source you trust. Verify published checksums before installing.",
    simpleEyebrow:"NO GUESSWORK", simpleTitle:"Three steps. That's it.", step1Title:"Pick a language", step1Text:"Choose the language you want to use on this page.",
    step2Title:"Choose a platform", step2Text:"Select Windows, macOS or Linux to view its package.", step3Title:"Download and install", step3Text:"Download the official package and follow its instructions.",
    faqTitle:"Good to know.", faq1Q:"Why is a download not available?", faq1A:"This starter project does not include executable installers. Add your real, tested packages and update the download catalog in app.js.",
    faq2Q:"Can I add another language?", faq2A:"Yes. Add its translations to the translations object in app.js and add an option to the language selector in index.html.",
    faq3Q:"How should I verify an installer?", faq3A:"Publish SHA-256 checksums through a trusted channel, sign your installers where supported, and provide release notes.",
    footerText:"A clear path from download to setup.", interface:"interface"
  },
  de: {
    navDownloads:"Downloads", navGuide:"So funktioniert's", navFaq:"FAQ", languageLabel:"Sprache wählen",
    eyebrow:"VERSION 2.4.0 · OFFIZIELLE DOWNLOADS", heroTitle:'Dein Setup.<br><span>Deine Sprache.</span>',
    heroDescription:"Wähle deine Plattform und bevorzugte Sprache. Finde das passende Paket mit verständlicher Installationshilfe.",
    heroCta:"Downloads ansehen", learnMore:"So funktioniert's", trust1:"Mehrsprachig", trust2:"Plattformspezifisch", trust3:"Klare Anleitungen",
    sectionEyebrow:"LOS GEHT'S", sectionTitle:"Wähle deinen Download.", sectionDescription:"Wähle eine Plattform, um das verfügbare Paket und Installationshinweise zu sehen.",
    windowsDetail:"Windows 10 oder neuer", macDetail:"macOS 12 oder neuer", linuxDetail:"64-Bit-Distributionen", recommended:"EMPFOHLENES PAKET",
    downloadButton:"Installer herunterladen", notConfigured:"Installationsdatei noch nicht hinterlegt", integrityNote:"Lade Installer nur aus vertrauenswürdigen Quellen herunter. Prüfe veröffentlichte Prüfsummen vor der Installation.",
    simpleEyebrow:"GANZ EINFACH", simpleTitle:"Drei Schritte. Fertig.", step1Title:"Sprache auswählen", step1Text:"Wähle die Sprache für diese Seite.",
    step2Title:"Plattform auswählen", step2Text:"Wähle Windows, macOS oder Linux.", step3Title:"Herunterladen und installieren", step3Text:"Lade das offizielle Paket herunter und folge den Anweisungen.",
    faqTitle:"Gut zu wissen.", faq1Q:"Warum ist kein Download verfügbar?", faq1A:"Dieses Starterprojekt enthält keine ausführbaren Installer. Füge deine echten, getesteten Pakete hinzu und aktualisiere den Download-Katalog in app.js.",
    faq2Q:"Kann ich eine weitere Sprache hinzufügen?", faq2A:"Ja. Ergänze die Übersetzungen im translations-Objekt in app.js und füge eine Option in index.html hinzu.",
    faq3Q:"Wie überprüfe ich einen Installer?", faq3A:"Veröffentliche SHA-256-Prüfsummen über einen vertrauenswürdigen Kanal, signiere Installer wenn möglich und stelle Versionshinweise bereit.",
    footerText:"Ein klarer Weg vom Download zur Installation.", interface:"Oberfläche"
  },
  fr: {
    navDownloads:"Téléchargements", navGuide:"Fonctionnement", navFaq:"FAQ", languageLabel:"Choisir la langue",
    eyebrow:"VERSION 2.4.0 · TÉLÉCHARGEMENTS OFFICIELS", heroTitle:'Votre installation.<br><span>Votre langue.</span>',
    heroDescription:"Choisissez votre plateforme et votre langue. Trouvez le bon paquet avec des instructions claires.",
    heroCta:"Voir les téléchargements", learnMore:"Comment ça marche", trust1:"Multilingue", trust2:"Adapté à la plateforme", trust3:"Instructions claires",
    sectionEyebrow:"COMMENCER", sectionTitle:"Choisissez votre téléchargement.", sectionDescription:"Sélectionnez une plateforme pour voir le paquet et les notes d'installation.",
    windowsDetail:"Windows 10 ou ultérieur", macDetail:"macOS 12 ou ultérieur", linuxDetail:"Distributions 64 bits", recommended:"PAQUET RECOMMANDÉ",
    downloadButton:"Télécharger l'installateur", notConfigured:"Fichier d'installation non configuré", integrityNote:"Téléchargez uniquement depuis une source fiable. Vérifiez les sommes de contrôle avant l'installation.",
    simpleEyebrow:"EN TOUTE SIMPLICITÉ", simpleTitle:"Trois étapes. C'est tout.", step1Title:"Choisir une langue", step1Text:"Choisissez la langue de cette page.",
    step2Title:"Choisir une plateforme", step2Text:"Sélectionnez Windows, macOS ou Linux.", step3Title:"Télécharger et installer", step3Text:"Téléchargez le paquet officiel et suivez les instructions.",
    faqTitle:"Bon à savoir.", faq1Q:"Pourquoi aucun téléchargement n'est-il disponible ?", faq1A:"Ce projet de démarrage ne contient pas d'installateurs exécutables. Ajoutez vos vrais paquets testés et mettez à jour le catalogue dans app.js.",
    faq2Q:"Puis-je ajouter une autre langue ?", faq2A:"Oui. Ajoutez les traductions dans l'objet translations de app.js et une option au sélecteur dans index.html.",
    faq3Q:"Comment vérifier un installateur ?", faq3A:"Publiez les sommes SHA-256 via un canal fiable, signez vos installateurs si possible et fournissez des notes de version.",
    footerText:"Un parcours clair du téléchargement à l'installation.", interface:"interface"
  },
  es: {
    navDownloads:"Descargas", navGuide:"Cómo funciona", navFaq:"Preguntas", languageLabel:"Elegir idioma",
    eyebrow:"VERSIÓN 2.4.0 · DESCARGAS OFICIALES", heroTitle:'Tu instalación.<br><span>Tu idioma.</span>',
    heroDescription:"Elige tu plataforma e idioma preferido. Encuentra el paquete adecuado con instrucciones claras.",
    heroCta:"Ver descargas", learnMore:"Cómo funciona", trust1:"Multilingüe", trust2:"Por plataforma", trust3:"Instrucciones claras",
    sectionEyebrow:"EMPEZAR", sectionTitle:"Elige tu descarga.", sectionDescription:"Selecciona una plataforma para ver el paquete y las instrucciones.",
    windowsDetail:"Windows 10 o posterior", macDetail:"macOS 12 o posterior", linuxDetail:"Distribuciones de 64 bits", recommended:"PAQUETE RECOMENDADO",
    downloadButton:"Descargar instalador", notConfigured:"Archivo de instalación aún no configurado", integrityNote:"Descarga instaladores solo de fuentes confiables. Verifica las sumas de comprobación antes de instalar.",
    simpleEyebrow:"SIN COMPLICACIONES", simpleTitle:"Tres pasos. Y listo.", step1Title:"Elige un idioma", step1Text:"Elige el idioma que quieres usar en esta página.",
    step2Title:"Elige una plataforma", step2Text:"Selecciona Windows, macOS o Linux.", step3Title:"Descarga e instala", step3Text:"Descarga el paquete oficial y sigue sus instrucciones.",
    faqTitle:"Información útil.", faq1Q:"¿Por qué no hay una descarga disponible?", faq1A:"Este proyecto inicial no incluye instaladores ejecutables. Añade tus paquetes reales y probados y actualiza el catálogo en app.js.",
    faq2Q:"¿Puedo añadir otro idioma?", faq2A:"Sí. Añade las traducciones al objeto translations en app.js y una opción al selector de idioma en index.html.",
    faq3Q:"¿Cómo verifico un instalador?", faq3A:"Publica sumas SHA-256 mediante un canal confiable, firma los instaladores cuando sea posible y proporciona notas de versión.",
    footerText:"Un camino claro desde la descarga hasta la instalación.", interface:"interfaz"
  }
};

const platformInfo = {
  windows: { symbol:"⊞", label:"Windows", detail:"64-bit installer · Windows 10+", size:"Package size varies" },
  macos: { symbol:"⌘", label:"macOS", detail:"Universal package · macOS 12+", size:"Package size varies" },
  linux: { symbol:"◈", label:"Linux", detail:"64-bit package · compatible distributions", size:"Package size varies" }
};

const languageSelect = document.querySelector("#languageSelect");
const platformButtons = [...document.querySelectorAll("[data-platform]")];
const downloadButton = document.querySelector("#downloadButton");
let currentLanguage = "en";
let currentPlatform = "windows";

function applyLanguage(language) {
  currentLanguage = translations[language] ? language : "en";
  document.documentElement.lang = currentLanguage;
  languageSelect.value = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    const value = translations[currentLanguage][key];
    if (typeof value === "string") element.innerHTML = value;
  });
  updatePackage();
}

function updatePackage() {
  const info = platformInfo[currentPlatform];
  const t = translations[currentLanguage];
  document.querySelector("#packageSymbol").textContent = info.symbol;
  document.querySelector("#packageTitle").textContent = `LocalizedInstaller for ${info.label}`;
  document.querySelector("#packageDescription").textContent = info.detail;
  document.querySelector("#packageLocale").textContent = `${languageSelect.options[languageSelect.selectedIndex].text} ${t.interface}`;
  document.querySelector("#packageSize").textContent = info.size;

  const url = DOWNLOADS[currentPlatform];
  const status = document.querySelector("#downloadStatus");
  if (typeof url === "string" && /^https:\/\/[^ ]+$/i.test(url)) {
    downloadButton.href = url;
    downloadButton.target = "_blank";
    downloadButton.rel = "noopener noreferrer";
    downloadButton.setAttribute("aria-disabled", "false");
    downloadButton.removeAttribute("tabindex");
    status.textContent = "Official package link configured";
  } else {
    downloadButton.href = "#";
    downloadButton.removeAttribute("target");
    downloadButton.removeAttribute("rel");
    downloadButton.setAttribute("aria-disabled", "true");
    downloadButton.setAttribute("tabindex", "-1");
    status.textContent = t.notConfigured;
  }
}

languageSelect.addEventListener("change", (event) => applyLanguage(event.target.value));

platformButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentPlatform = button.dataset.platform;
    platformButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    updatePackage();
  });
});

downloadButton.addEventListener("click", (event) => {
  if (downloadButton.getAttribute("aria-disabled") === "true") {
    event.preventDefault();
    document.querySelector("#downloadStatus").textContent = translations[currentLanguage].notConfigured;
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal, .step-card").forEach((element) => revealObserver.observe(element));

applyLanguage("en");
