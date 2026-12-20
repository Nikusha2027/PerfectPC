const themeToggle = document.querySelector("[data-theme-toggle]");
const themeColor = document.querySelector('meta[name="theme-color"]');
const pageLoader = document.querySelector("[data-page-loader]");
const pageLoaderLabels = {
  ka: "გვერდი იტვირთება",
  en: "Loading page",
  fr: "Chargement de la page"
};

const updatePageLoaderLabel = () => {
  if (!pageLoader) return;
  const language = document.documentElement.lang;
  pageLoader.setAttribute("aria-label", pageLoaderLabels[language] || pageLoaderLabels.ka);
};

window.updatePageLoaderLabel = updatePageLoaderLabel;
updatePageLoaderLabel();

if (pageLoader) {
  const dismissPageLoader = () => {
    window.setTimeout(() => {
      pageLoader.classList.add("is-hidden");
      window.setTimeout(() => pageLoader.remove(), 300);
    }, 450);
  };

  if (document.readyState === "complete") {
    dismissPageLoader();
  } else {
    window.addEventListener("load", dismissPageLoader, { once: true });
  }
}

const updateThemeLabel = () => {
  if (!themeToggle) return;
  const isNight = document.documentElement.dataset.theme === "mixed";
  const language = document.documentElement.lang;
  const labels = {
    ka: ["ღრმა იისფერ თემაზე გადართვა", "ღამის იისფერ თემაზე გადართვა", "ღრმა იისფერი თემა", "ღამის იისფერი თემა"],
    en: ["Switch to deep violet theme", "Switch to night violet theme", "Deep violet theme", "Night violet theme"],
    fr: ["Passer au violet profond", "Passer au violet nocturne", "Thème violet profond", "Thème violet nocturne"]
  };
  const copy = labels[language] || labels.ka;
  themeToggle.setAttribute("aria-label", copy[isNight ? 0 : 1]);
  themeToggle.title = copy[isNight ? 2 : 3];
};

window.updateThemeLabel = updateThemeLabel;

const setTheme = (theme) => {
  const normalized = theme === "dark" ? "dark" : "mixed";
  document.documentElement.dataset.theme = normalized;
  localStorage.setItem("perfectpc-theme", normalized);
  if (themeToggle) themeToggle.checked = normalized === "dark";
  if (themeColor) themeColor.setAttribute("content", normalized === "dark" ? "#0c0616" : "#f5f0ff");
  updateThemeLabel();
};

if (themeToggle) {
  themeToggle.addEventListener("change", () => {
    setTheme(themeToggle.checked ? "dark" : "mixed");
  });
}

setTheme(localStorage.getItem("perfectpc-theme") || "mixed");

if (window.AOS) {
  window.AOS.init({
    duration: 700,
    easing: "ease-out-cubic",
    once: true,
    offset: 90,
    disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches
  });
}


