/**
 * Shared site chrome: header and footer web components.
 * Asset paths are relative to the site root (local file or hosted).
 */
const ASSETS = {
    images: "assets/images",
};

const NAV_ITEMS = [
    { href: "karin_latest.html", label: "Home" },
    { href: "karin_latest.html#about", label: "About" },
    {
        href: "karin_latest.html#services",
        label: "Services",
        children: [
            { href: "karin_latest.html#services", label: "All Services" },
            { href: "hypnotherapy.html", label: "Hypnotherapy" },
            {
                href: "ketamine.html",
                label: "Ketamine-Assisted Therapy:<br>Harm Reduction and Integration",
                html: true,
            },
            { href: "educational-assessment.html", label: "Psycho-Educational Assessment" },
            { href: "individual.html", label: "Individual Therapy" },
            { href: "sand-play.html", label: "Sand Play Therapy" },
            { href: "trauma.html", label: "Trauma Counselling" },
            { href: "emdr.html", label: "EMDR" },
            { href: "play-therapy.html", label: "Play Therapy" },
        ],
    },
    { href: "articles.html", label: "Articles" },
    { href: "karin_latest.html#contact", label: "Contact" },
];

function renderNavLinks() {
    return NAV_ITEMS.map((item) => {
        if (item.children) {
            const dropdownItems = item.children
                .map((child) => {
                    const label = child.html ? child.label : child.label;
                    return `<li><a class="dropdown-item" href="${child.href}">${label}</a></li>`;
                })
                .join("");

            return `
                <li class="nav-item dropdown nav-dropdown-hover">
                    <a class="nav-link mx-lg-5 dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" data-bs-display="static" data-bs-auto-close="outside" aria-expanded="false">${item.label}</a>
                    <ul class="dropdown-menu">${dropdownItems}</ul>
                </li>`;
        }

        return `
            <li class="nav-item">
                <a class="nav-link mx-lg-5" href="${item.href}">${item.label}</a>
            </li>`;
    }).join("");
}

function initHeaderNav() {
    document.addEventListener("click", function (event) {
        var link = event.target.closest("my-header a");
        if (!link) {
            return;
        }

        if (link.classList.contains("dropdown-toggle")) {
            return;
        }

        var offcanvas = document.getElementById("offcanvasNavbar");
        if (!offcanvas || !offcanvas.classList.contains("show")) {
            return;
        }

        if (typeof bootstrap !== "undefined" && bootstrap.Offcanvas) {
            var instance = bootstrap.Offcanvas.getInstance(offcanvas);
            if (instance) {
                instance.hide();
            }
        }
    });
}

class SiteHeader extends HTMLElement {
    connectedCallback() {
        const img = ASSETS.images;
        this.innerHTML = `
        <div class="container_header">
        <img class="image" src="${img}/head.png" alt="">
        <h1 class="head1">Karin Bronkhorst</h1>
        <h2 class="head2">EDUCATIONAL PSYCHOLOGIST</h2>
        <hr class="h-hr">
    <img class="logo" src="${img}/logo.png" alt="Karin Bronkhorst logo">
       <nav class="navbar navbar-expand-lg" aria-label="Main navigation">
        <div class="container-fluid">
            <a class="navbar-brand" href="#" aria-hidden="true"></a>
            <button class="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbar" aria-controls="offcanvasNavbar" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="offcanvas offcanvas-end" tabindex="-1" id="offcanvasNavbar" aria-labelledby="offcanvasNavbarLabel">
            <div class="offcanvas-header">
                <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
            </div>
                <div class="offcanvas-body">
                    <ul class="navbar-nav justify-content-center flex-grow-1 pe-3">
                        ${renderNavLinks()}
                    </ul>
                </div>
            </div>
        </div>
    </nav>
        </div>`;
    }
}

class SiteFooter extends HTMLElement {
    connectedCallback() {
        const year = new Date().getFullYear();
        const img = ASSETS.images;
        this.innerHTML = `
        <footer class="kl-footer">
            <div class="kl-footer__main">
                <div class="kl-footer__grid">
                    <div class="kl-footer__brand">
                        <img src="${img}/logo.png" alt="Karin Bronkhorst logo">
                        <p>Educational Psychologist dedicated to helping children, adolescents, and adults overcome anxiety,
                            depression, and trauma through compassionate, evidence-based care.</p>
                        <div class="kl-footer__social">
                            <a href="tel:+27718714859" aria-label="Phone"><i class="fa-solid fa-phone" aria-hidden="true"></i></a>
                            <a href="mailto:reception@karinbronkhorst.co.za" aria-label="Email"><i class="fa-solid fa-envelope" aria-hidden="true"></i></a>
                            <a href="https://maps.app.goo.gl/jQ387G1XZQRpcdMd8" target="_blank" rel="noopener noreferrer"
                                aria-label="Location"><i class="fa-solid fa-location-dot" aria-hidden="true"></i></a>
                        </div>
                    </div>

                    <div>
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="karin_latest.html">Home</a></li>
                            <li><a href="karin_latest.html#about">About</a></li>
                            <li><a href="karin_latest.html#services">Services</a></li>
                            <li><a href="articles.html">Blog</a></li>
                            <li><a href="karin_latest.html#contact">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4>Services</h4>
                        <ul>
                            <li><a href="hypnotherapy.html">Hypnotherapy</a></li>
                            <li><a href="emdr.html">EMDR</a></li>
                            <li><a href="play-therapy.html">Play Therapy</a></li>
                            <li><a href="sand-play.html">Sand Play Therapy</a></li>
                            <li><a href="individual.html">Individual Therapy</a></li>
                            <li><a href="trauma.html">Trauma Counselling</a></li>
                        </ul>
                    </div>

                    <div class="kl-footer__contact-col">
                        <h4>Contact</h4>
                        <ul class="kl-footer__contact">
                            <li>
                                <i class="fa-solid fa-phone" aria-hidden="true"></i>
                                <a href="tel:+27718714859">071 871 4859</a> / <a href="tel:+27114638330">011 463 8330</a>
                            </li>
                            <li>
                                <i class="fa-solid fa-envelope" aria-hidden="true"></i>
                                <a href="mailto:reception@karinbronkhorst.co.za">reception@karinbronkhorst.co.za</a>
                            </li>
                            <li>
                                <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
                                <a href="https://maps.app.goo.gl/jQ387G1XZQRpcdMd8" target="_blank" rel="noopener noreferrer">1 Longford Rd, Bryanston, Sandton</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="kl-footer__bottom">
                <div class="kl-footer__green-curve" aria-hidden="true"></div>
                <div class="kl-footer__purple-bar">
                    <p>&copy; ${year} Karin Bronkhorst. All rights reserved.</p>
                </div>
            </div>
        </footer>`;
    }
}

customElements.define("my-header", SiteHeader);
customElements.define("my-footer", SiteFooter);

function initScrollToTop() {
    if (document.getElementById("scroll-to-top")) {
        return;
    }

    const button = document.createElement("button");
    button.type = "button";
    button.id = "scroll-to-top";
    button.className = "scroll-to-top";
    button.setAttribute("aria-label", "Scroll to top");
    button.innerHTML = '<i class="fa-solid fa-chevron-up" aria-hidden="true"></i>';
    document.body.appendChild(button);

    const toggleVisibility = () => {
        if (window.scrollY > 300) {
            button.classList.add("is-visible");
        } else {
            button.classList.remove("is-visible");
        }
    };

    button.addEventListener("click", () => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    });

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
        initScrollToTop();
        initHeaderNav();
    });
} else {
    initScrollToTop();
    initHeaderNav();
}
