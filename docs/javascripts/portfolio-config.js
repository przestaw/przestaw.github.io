window.przestawPortfolio = {
  navigation: {
    defaultLocale: "en",
    brand: { name: "Przemysław Stawczyk", subtitle: "C++ / Python Engineer" },
    locales: {
      en: { prefix: "/", ariaLabel: "Main navigation", languageLabel: "Language selector", shortLabel: "EN" },
      pl: { prefix: "/pl/", ariaLabel: "Nawigacja główna", languageLabel: "Wybór języka", shortLabel: "PL" }
    },
    pages: [
      { labels: { en: "Home", pl: "Start" }, paths: { en: "/", pl: "/pl/" } },
      { labels: { en: "Blog", pl: "Blog" }, paths: { en: "/blog/", pl: "/pl/blog/" } },
      { labels: { en: "Projects", pl: "Projekty" }, paths: { en: "/projects/", pl: "/pl/projekty/" } },
      { labels: { en: "Yocto course", pl: "Kurs Yocto" }, paths: { en: "/yocto/", pl: "/pl/yocto/" } },
      { labels: { en: "Boost.Python", pl: "Boost.Python" }, paths: { en: "/boost-python/", pl: "/pl/boost-python/" } },
      { labels: { en: "workctl", pl: "workctl" }, paths: { en: "/workctl/", pl: "/pl/workctl/" } },
      { labels: { en: "Contact", pl: "Kontakt" }, paths: { en: "/#contact", pl: "/pl/#contact" } }
    ]
  }
};

const coursePath = location.pathname.match(/^\/(?:pl\/)?yocto\/(.*)$/);
if (coursePath) {
  // Old chapter fragments never reach the server. The course map owns their targets.
  function followChapter() {
    const link = document.getElementById(location.hash.slice(1));
    if (link && link.matches("a[href][id]") && /^\d+-/.test(link.id)) {
      location.replace(link.href);
    }
  }
  if (!coursePath[1]) {
    followChapter();
    window.addEventListener("hashchange", followChapter);
  } else {
    window.addEventListener("load", () => {
      for (const link of document.querySelectorAll("#dm-main-nav .dm-lang-opt")) {
        link.href = new URL(coursePath[1], link.href);
      }
    });
  }
}
