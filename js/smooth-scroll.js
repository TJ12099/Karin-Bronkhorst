/**
 * Instant in-page section navigation for karin_latest.html
 */
(function () {
    "use strict";

    if (!document.body.classList.contains("page-kl")) {
        return;
    }

    if ("scrollRestoration" in history) {
        history.scrollRestoration = "manual";
    }

    function getScrollOffset() {
        return 24;
    }

    function jumpToTarget(target) {
        var top =
            target.getBoundingClientRect().top + window.scrollY - getScrollOffset();

        window.scrollTo({
            top: Math.max(0, top),
            left: 0,
            behavior: "instant",
        });
    }

    document.addEventListener("click", function (event) {
        var link = event.target.closest('a[href^="#"]');
        if (!link) {
            return;
        }

        var href = link.getAttribute("href");

        if (!href || href === "#") {
            if (link.classList.contains("dropdown-toggle")) {
                return;
            }

            event.preventDefault();
            window.scrollTo({ top: 0, left: 0, behavior: "instant" });
            history.pushState(null, "", window.location.pathname + window.location.search);
            return;
        }

        var target = document.querySelector(href);
        if (!target) {
            return;
        }

        event.preventDefault();
        jumpToTarget(target);
        history.pushState(null, "", href);
    });

    function jumpToInitialHash() {
        if (!window.location.hash) {
            return;
        }

        var target = document.querySelector(window.location.hash);
        if (!target) {
            return;
        }

        window.scrollTo(0, 0);
        jumpToTarget(target);
    }

    if (document.readyState === "complete") {
        jumpToInitialHash();
    } else {
        window.addEventListener("load", jumpToInitialHash);
    }
})();
