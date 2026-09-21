/* =========================================================
   Global - Bilingual language switcher (AR / EN)
   Uses data-en / data-ar attributes on each text element,
   data-ph-en / data-ph-ar for input placeholders.
   ========================================================= */
(function () {
    "use strict";

    var STORAGE_KEY = "global-lang";

    // Tiny head script already set the initial dir/lang before render.
    function getStoredLang() {
        try {
            var v = localStorage.getItem(STORAGE_KEY);
            return v === "en" || v === "ar" ? v : "ar";
        } catch (e) {
            return "ar";
        }
    }

    function applyLang(lang) {
        var root = document.documentElement;

        // direction & language
        root.setAttribute("lang", lang);
        root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

        // switch every translatable text element (deepest-first so parents
        // containing other translatable elements are left to their children)
        var nodes = document.querySelectorAll("[data-en]");
        var els = Array.prototype.slice.call(nodes);
        els.reverse().forEach(function (el) {
            if (el.querySelector("[data-en]")) return; // has nested translatable
            var text = el.getAttribute("data-" + lang);
            if (text !== null) el.textContent = text;
        });

        // placeholders
        document.querySelectorAll("[data-ph-en]").forEach(function (el) {
            var ph = el.getAttribute("data-ph-" + lang);
            if (ph !== null) el.setAttribute("placeholder", ph);
        });

        // language switch button label (shows the *target* language)
        document.querySelectorAll(".lang-toggle").forEach(function (btn) {
            btn.setAttribute("data-target-lang", lang === "ar" ? "en" : "ar");
            var label = btn.querySelector("[data-lang-label]");
            if (label) {
                label.textContent = lang === "ar" ? "EN" : "عربي";
            }
            var icon = btn.querySelector("[data-lang-icon]");
            if (icon) {
                icon.textContent = lang === "ar" ? "🌐" : "🌐";
            }
        });

        // swap directional arrow glyphs shown next to buttons
        document.querySelectorAll(".fa-arrow-right, .fa-arrow-left").forEach(function (icon) {
            var isRtl = lang === "ar";
            icon.classList.toggle("rtl-flip", isRtl);
        });

        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (e) { /* ignore */ }

        // NOTE: the testimonial Owl carousel is intentionally left ALONE on
        // language switch. Slide boxes are %-based (language independent) and
        // Owl positions them with physical `left`, so rebuilding it for RTL
        // only ever caused jumbled layouts. The Arabic text inside the slides
        // renders correctly via Unicode bidi (rtl.css keeps the slides LTR).
        // re-render WOW animations are not needed; keep wow state
    }

    // click handlers on language buttons
    document.querySelectorAll(".lang-toggle").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            var current = document.documentElement.getAttribute("lang") || getStoredLang();
            var next = current === "ar" ? "en" : "ar";
            applyLang(next);
        });
    });

    // initialize
    applyLang(getStoredLang());
})();