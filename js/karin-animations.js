/**
 * Animations and scroll interactivity for karin_latest.html
 */
(function () {
    "use strict";

    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function initHeroEntrance() {
        var hero = document.querySelector(".page-kl .kl-hero");
        if (!hero) return;

        requestAnimationFrame(function () {
            hero.classList.add("is-loaded");
        });
    }

    function assignReveal(el, variant, delay) {
        el.classList.add("kl-reveal", "kl-reveal--" + variant);
        if (delay) {
            el.style.setProperty("--reveal-delay", delay + "ms");
        }
    }

    function initScrollReveal() {
        var configs = [
            { sel: ".kl-quote__inner", variant: "fade" },
            { sel: ".kl-growth-purple__inner", variant: "left" },
            { sel: ".kl-growth-purple__image", variant: "right" },
            { sel: ".kl-about__content-inner .kl-heading", variant: "up" },
            { sel: ".kl-about__content-inner .kl-about__text", variant: "up", stagger: 120 },
            { sel: ".kl-about__stat", variant: "up", stagger: 100 },
            { sel: ".kl-about__content-inner .kl-btn", variant: "up" },
            { sel: ".kl-services__head", variant: "up" },
            { sel: ".kl-growth-white__text", variant: "left" },
            { sel: ".kl-growth-white__image", variant: "right" },
            { sel: ".kl-journey__inner .kl-heading", variant: "up" },
            { sel: ".kl-journey__inner .kl-journey__lead", variant: "up" },
            { sel: ".kl-journey__step", variant: "up", stagger: 150 },
            { sel: ".kl-therapy-types .kl-heading", variant: "up" },
            { sel: ".kl-therapy-pill", variant: "up", stagger: 60 },
            { sel: ".kl-who__content .kl-heading", variant: "up" },
            { sel: ".kl-who__intro", variant: "up" },
            { sel: ".kl-who__list li", variant: "left", stagger: 80 },
            { sel: ".kl-who__image", variant: "right" },
            { sel: ".kl-client-base__image", variant: "left" },
            { sel: ".kl-client-base__content .kl-heading", variant: "up" },
            { sel: ".kl-client-base__text", variant: "up" },
            { sel: ".kl-client-base__list li", variant: "up", stagger: 90 },
            { sel: ".kl-contact__form-wrap", variant: "left" },
            { sel: ".kl-contact__info-wrap", variant: "right" },
            { sel: ".kl-contact-info__card", variant: "up", stagger: 120 },
            { sel: ".kl-map", variant: "scale" },
            { sel: ".kl-newsletter__text", variant: "left" },
            { sel: ".kl-newsletter__form", variant: "right" },
            { sel: ".kl-footer__brand", variant: "up" },
            { sel: ".kl-footer__grid > div:not(.kl-footer__brand)", variant: "up", stagger: 100 },
        ];

        var targets = [];

        configs.forEach(function (cfg) {
            var nodes = document.querySelectorAll(".page-kl " + cfg.sel);
            nodes.forEach(function (node, i) {
                var delay = cfg.stagger ? i * cfg.stagger : 0;
                assignReveal(node, cfg.variant, delay);
                targets.push(node);
            });
        });

        if (reducedMotion) {
            targets.forEach(function (el) {
                el.classList.add("is-visible");
            });
            return;
        }

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
        );

        targets.forEach(function (el) {
            observer.observe(el);
        });
    }

    function initStatCounters() {
        var stats = document.querySelectorAll(".page-kl .kl-about__stat strong");
        if (!stats.length) return;

        if (reducedMotion) return;

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    var el = entry.target;
                    var raw = el.textContent.trim();
                    var match = raw.match(/(\d+)/);
                    if (!match) return;

                    var target = parseInt(match[1], 10);
                    var suffix = raw.replace(match[1], "");
                    var duration = 1400;
                    var start = performance.now();

                    function tick(now) {
                        var progress = Math.min((now - start) / duration, 1);
                        var eased = 1 - Math.pow(1 - progress, 3);
                        el.textContent = Math.round(target * eased) + suffix;
                        if (progress < 1) {
                            requestAnimationFrame(tick);
                        }
                    }

                    requestAnimationFrame(tick);
                    observer.unobserve(el);
                });
            },
            { threshold: 0.5 }
        );

        stats.forEach(function (stat) {
            observer.observe(stat);
        });
    }

    function initJourneyWave() {
        var path = document.querySelector(".page-kl .kl-journey__wave path");
        if (!path || reducedMotion) return;

        var length = path.getTotalLength();
        path.style.strokeDasharray = length + " " + length;
        path.style.strokeDashoffset = length;

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    path.classList.add("is-drawn");
                    observer.unobserve(entry.target);
                });
            },
            { threshold: 0.3 }
        );

        var steps = document.querySelector(".page-kl .kl-journey__steps");
        if (steps) observer.observe(steps);
    }

    function initFloatingImages() {
        if (reducedMotion) return;

        var floatTargets = document.querySelectorAll(
            ".page-kl .kl-growth-purple__image img, .page-kl .kl-growth-white__image img, .page-kl .kl-client-base__image img"
        );

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    entry.target.classList.toggle("kl-float", entry.isIntersecting);
                });
            },
            { threshold: 0.2 }
        );

        floatTargets.forEach(function (img) {
            observer.observe(img);
        });
    }

    function fixNavLinksForLandingPage() {
        if (!document.body.classList.contains("page-kl")) return;
        if (!document.querySelector(".page-kl #about")) return;

        document.querySelectorAll('my-header a[href^="karin_latest.html#"]').forEach(function (link) {
            var hash = link.getAttribute("href").split("#")[1];
            if (hash) link.setAttribute("href", "#" + hash);
        });

        document.querySelectorAll('my-header a[href="karin_latest.html"]').forEach(function (link) {
            link.setAttribute("href", "#");
        });

        document.querySelectorAll('my-footer a[href^="karin_latest.html#"]').forEach(function (link) {
            var hash = link.getAttribute("href").split("#")[1];
            if (hash) link.setAttribute("href", "#" + hash);
        });

        document.querySelectorAll('my-footer a[href="karin_latest.html"]').forEach(function (link) {
            link.setAttribute("href", "#");
        });
    }

    function initNavHighlight() {
        var sections = document.querySelectorAll(
            ".page-kl main section[id], .page-kl .kl-contact[id]"
        );
        if (!sections.length) return;

        var navLinks = document.querySelectorAll(
            'my-header a.nav-link[href^="#"], my-header a.dropdown-item[href^="#"]'
        );
        if (!navLinks.length) return;

        var linkMap = {};
        navLinks.forEach(function (link) {
            var id = link.getAttribute("href").slice(1);
            if (id) linkMap[id] = link;
        });

        function updateActive() {
            var scrollPos = window.scrollY + 120;
            var current = "";

            sections.forEach(function (section) {
                if (section.offsetTop <= scrollPos) {
                    current = section.id;
                }
            });

            navLinks.forEach(function (link) {
                link.classList.remove("kl-nav-active");
            });

            if (current && linkMap[current]) {
                linkMap[current].classList.add("kl-nav-active");
            }
        }

        window.addEventListener("scroll", updateActive, { passive: true });
        updateActive();
    }

    function initButtonPress() {
        document.querySelectorAll(".page-kl .kl-btn, .page-kl .kl-newsletter__btn, .page-kl .kl-services__nav-btn").forEach(function (btn) {
            btn.addEventListener("mousedown", function () {
                btn.classList.add("is-pressed");
            });
            btn.addEventListener("mouseup", function () {
                btn.classList.remove("is-pressed");
            });
            btn.addEventListener("mouseleave", function () {
                btn.classList.remove("is-pressed");
            });
        });
    }

    function initAnchorNav() {
        document.querySelectorAll(
            'my-header a[href^="#"]:not(.dropdown-toggle), .page-kl .kl-footer a[href^="#"]'
        ).forEach(function (link) {
            link.addEventListener("click", function () {
                var offcanvas = document.getElementById("offcanvasNavbar");
                if (!offcanvas || !offcanvas.classList.contains("show")) return;
                if (typeof bootstrap !== "undefined" && bootstrap.Offcanvas) {
                    var instance = bootstrap.Offcanvas.getInstance(offcanvas);
                    if (instance) instance.hide();
                }
            });
        });
    }

    function init() {
        fixNavLinksForLandingPage();
        initAnchorNav();
        initHeroEntrance();
        initScrollReveal();
        initStatCounters();
        initJourneyWave();
        initFloatingImages();
        initNavHighlight();
        initButtonPress();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
