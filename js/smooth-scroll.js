/**
 * Gentle in-page scrolling for karin_latest.html
 */
(function () {
    "use strict";

    if (!document.body.classList.contains("page-kl")) {
        return;
    }

    var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var lenis = null;

    if (!prefersReducedMotion && typeof Lenis !== "undefined") {
        if ("scrollRestoration" in history) {
            history.scrollRestoration = "manual";
        }

        lenis = new Lenis({
            duration: 1.4,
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
    }

    function currentPageName() {
        var path = window.location.pathname || "";
        var file = path.split("/").pop();
        return file || "index.html";
    }

    function getSamePageHash(href) {
        if (!href || href === "#") {
            return null;
        }

        if (href.charAt(0) === "#") {
            return href;
        }

        var linkUrl;

        try {
            linkUrl = new URL(href, window.location.href);
        } catch (error) {
            return null;
        }

        if (!linkUrl.hash) {
            return null;
        }

        var currentFile = currentPageName();
        var linkFile = linkUrl.pathname.split("/").pop() || "index.html";
        var homePages = { "index.html": true, "karin_latest.html": true };

        if (linkFile === currentFile) {
            return linkUrl.hash;
        }

        if (homePages[currentFile] && homePages[linkFile]) {
            return linkUrl.hash;
        }

        return null;
    }

    function getScrollOffset(target) {
        var marginTop = 0;

        if (target && window.getComputedStyle) {
            marginTop = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
        }

        return -(marginTop + 16);
    }

    function scrollToTarget(target, duration) {
        if (!target) {
            return;
        }

        if (lenis) {
            lenis.scrollTo(target, {
                offset: getScrollOffset(target),
                duration: duration || 2.2,
            });
            return;
        }

        var top = target.getBoundingClientRect().top + window.scrollY + getScrollOffset(target);
        window.scrollTo({
            top: top,
            behavior: prefersReducedMotion ? "auto" : "smooth",
        });
    }

    function updateHistory(href) {
        var hash = getSamePageHash(href);

        if (!hash) {
            return;
        }

        history.pushState(null, "", href.charAt(0) === "#" ? hash : href);
    }

    document.addEventListener("click", function (event) {
        var link = event.target.closest("a[href]");
        if (!link) {
            return;
        }

        var href = link.getAttribute("href");
        var hash = getSamePageHash(href);

        if (!hash) {
            return;
        }

        if (href === "#" || hash === "#") {
            if (link.classList.contains("dropdown-toggle")) {
                return;
            }

            event.preventDefault();
            scrollToTarget(document.documentElement, 2);
            history.pushState(null, "", window.location.pathname);
            return;
        }

        var target = document.querySelector(hash);
        if (!target) {
            return;
        }

        event.preventDefault();
        scrollToTarget(target);
        updateHistory(href);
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

        window.setTimeout(function () {
            scrollToTarget(target, 2.4);
        }, 160);
    }

    if (document.readyState === "complete") {
        setTimeout(scrollToInitialHash, 120);
    } else {
        window.addEventListener("load", function () {
            setTimeout(scrollToInitialHash, 120);
        });
    }
})();
