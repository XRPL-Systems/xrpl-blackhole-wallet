(function () {
  "use strict";

  var meta = {
    en: ["English", "EN", "gb"],
    de: ["Deutsch", "DE", "de"],
    fr: ["Francais", "FR", "fr"],
    es: ["Espanol", "ES", "es"],
    pt: ["Portugues", "PT", "pt"],
    it: ["Italiano", "IT", "it"],
    ar: ["Arabic", "AR", "sa"],
    hi: ["Hindi", "HI", "in"],
    id: ["Indonesia", "ID", "id"],
    zh: ["Chinese", "ZH", "cn"],
    ja: ["Japanese", "JA", "jp"],
    ko: ["Korean", "KO", "kr"],
  };

  var list = document.getElementById("navLangList");
  var button = document.getElementById("navLangBtn");
  var wrap = document.getElementById("navLangWrap");
  var currentText = document.getElementById("navLangCurrent");
  var currentFlag = document.getElementById("navLangFlag");
  var menu = document.getElementById("navMenu");
  var hamburger = document.getElementById("navHamburger");
  var supported = window.BLACKHOLE_LANGS || Object.keys(meta);

  function flagPath(code) {
    return "assets/flags/" + meta[code][2] + ".svg";
  }

  function setLanguage(code) {
    if (!meta[code] || supported.indexOf(code) === -1) code = "en";
    currentText.textContent = meta[code][1];
    currentFlag.src = flagPath(code);
    currentFlag.alt = meta[code][0];
    document.documentElement.lang = code;
    document.documentElement.dir = code === "ar" ? "rtl" : "ltr";
    list.querySelectorAll("[data-lang]").forEach(function (link) {
      link.classList.toggle("current", link.dataset.lang === code);
    });
    try {
      localStorage.setItem("xrpl_lang", code);
    } catch (error) {
      void error;
    }
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", code);
      history.replaceState({}, "", url);
    } catch (error) {
      void error;
    }
    if (typeof window.XRPL_PAGE_SET_LANGUAGE === "function") {
      window.XRPL_PAGE_SET_LANGUAGE(code);
    }
  }

  supported.forEach(function (code) {
    if (!meta[code]) return;
    var link = document.createElement("a");
    var image = document.createElement("img");
    var text = document.createElement("span");
    link.href = "#";
    link.dataset.lang = code;
    image.src = flagPath(code);
    image.alt = meta[code][0];
    image.className = "lang-flag";
    text.textContent = meta[code][0];
    link.append(image, text);
    link.addEventListener("click", function (event) {
      event.preventDefault();
      setLanguage(code);
      wrap.classList.remove("open");
    });
    list.appendChild(link);
  });

  button.addEventListener("click", function (event) {
    event.stopPropagation();
    wrap.classList.toggle("open");
  });

  hamburger.addEventListener("click", function () {
    menu.classList.toggle("mobile-open");
  });

  document.addEventListener("click", function (event) {
    if (!wrap.contains(event.target)) wrap.classList.remove("open");
    if (!menu.contains(event.target) && !hamburger.contains(event.target)) {
      menu.classList.remove("mobile-open");
    }
  });

  var query = new URLSearchParams(window.location.search).get("lang");
  var saved = "";
  try {
    saved = localStorage.getItem("xrpl_lang") || "";
  } catch (error) {
    void error;
  }
  setLanguage(query || saved || "en");
})();
