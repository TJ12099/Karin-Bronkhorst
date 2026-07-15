/**
 * Lenis momentum scroll for karin_latest.html
 */
(function () {
    "use strict";

    if (!document.body.classList.contains("page-kl")) {
        return;
    }

    if (typeof Lenis === "undefined") {
        return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    if ("scrollRestoration" in history) {
        history.scrollRestoration = "manual";
    }

    var lenis = new Lenis({
        duration: 2,
        easing: function (t) {
            return Math.min(1, 1.001 - Math.pow(2, -10 * t));
        },
        smoothWheel: true,
        touchMultiplier: 1.1,
    });

    window.siteLenis = lenis;

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    lenis.on("scroll", function () {
        window.dispatchEvent(new Event("scroll"));
    });

    function getScrollOffset() {
        /* Header is not fixed — only a little breathing room at the top */
        return -24;
    }

    function scrollToTarget(target, duration) {
        lenis.scrollTo(target, {
            offset: getScrollOffset(),
            duration: duration || 3.2,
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
            lenis.scrollTo(0, { duration: 2.5 });
            return;
        }

        var target = document.querySelector(href);
        if (!target) {
            return;
        }

        event.preventDefault();
        scrollToTarget(target);
        history.pushState(null, "", href);
    });

    function scrollToInitialHash() {
        if (!window.location.hash) {
            return;
        }

        var target = document.querySelector(window.location.hash);
        if (!target) {
            return;
        }

        window.scrollTo(0, 0);
        scrollToTarget(target, 3.5);
    }

    if (document.readyState === "complete") {
        setTimeout(scrollToInitialHash, 120);
    } else {
        window.addEventListener("load", function () {
            setTimeout(scrollToInitialHash, 120);
        });
    }
})();
