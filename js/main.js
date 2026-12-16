// LAMP landing page: mobile menu, plan tabs, footer year. No tracking, no cookies.
(function () {
    "use strict";

    // Mobile menu
    var btn = document.querySelector(".menu-btn");
    var nav = document.getElementById("nav");
    if (btn && nav) {
        var setOpen = function (open) {
            btn.setAttribute("aria-expanded", String(open));
            btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
            document.body.classList.toggle("menu-open", open);
        };
        btn.addEventListener("click", function () {
            setOpen(btn.getAttribute("aria-expanded") !== "true");
        });
        nav.addEventListener("click", function (e) {
            if (e.target.closest("a")) setOpen(false);
        });
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") setOpen(false);
        });
    }

    // Plan tabs (arrow keys move between tabs, as screen-reader users expect)
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.toggle [role="tab"]'));
    var select = function (tab) {
        tabs.forEach(function (t) {
            var on = t === tab;
            t.setAttribute("aria-selected", String(on));
            t.tabIndex = on ? 0 : -1;
            document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
        });
    };
    tabs.forEach(function (tab, i) {
        tab.tabIndex = i === 0 ? 0 : -1;
        tab.addEventListener("click", function () { select(tab); });
        tab.addEventListener("keydown", function (e) {
            if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
            var next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
            select(next);
            next.focus();
        });
    });

    var year = document.querySelector("[data-year]");
    if (year) year.textContent = String(new Date().getFullYear());
})();
