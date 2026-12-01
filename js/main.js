/* Interações e animações do site */
document.addEventListener("DOMContentLoaded", () => {
    // Revela seções e cards suavemente conforme entram na tela.
    const revealTargets = document.querySelectorAll(".secao, .stats, .citacao, .card-foto, .foto-grande, #detalhes .painel");
    revealTargets.forEach((element) => element.classList.add("reveal"));

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" });
        revealTargets.forEach((element) => observer.observe(element));
    } else {
        revealTargets.forEach((element) => element.classList.add("is-visible"));
    }

    // O botão/link "Sobre" rola suavemente até a seção nas duas páginas.
    document.querySelectorAll('a.link-sobre[href="#sobre"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            const target = document.getElementById("sobre");
            if (!target) return;
            event.preventDefault();
            const menu = document.getElementById("menu");
            if (menu && menu.classList.contains("show") && window.bootstrap) {
                bootstrap.Collapse.getOrCreateInstance(menu).hide();
            }
            target.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                block: "start"
            });
            history.replaceState(null, "", "#sobre");
        });
    });

    // Links do menu Explorar: rolagem suave até a seção escolhida.
    document.querySelectorAll("#menu .dropdown-item[href^='#']").forEach((link) => {
        link.addEventListener("click", (event) => {
            const target = document.querySelector(link.getAttribute("href"));
            if (!target) return;
            event.preventDefault();
            const dropdown = link.closest(".dropdown");
            const toggle = dropdown && dropdown.querySelector("[data-bs-toggle='dropdown']");
            if (toggle && window.bootstrap) bootstrap.Dropdown.getOrCreateInstance(toggle).hide();
            const menu = document.getElementById("menu");
            if (menu && menu.classList.contains("show") && window.bootstrap) {
                bootstrap.Collapse.getOrCreateInstance(menu).hide();
            }
            target.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                block: "start"
            });
            history.replaceState(null, "", link.getAttribute("href"));
        });
    });

    // Fecha o menu móvel depois que um link principal é selecionado.
    document.querySelectorAll("#menu > .navbar-nav > .nav-item > .nav-link[href^='#']").forEach((link) => {
        link.addEventListener("click", () => {
            const menu = document.getElementById("menu");
            if (menu && menu.classList.contains("show") && window.bootstrap) {
                bootstrap.Collapse.getOrCreateInstance(menu).hide();
            }
        });
    });

    // A galeria pode ser explorada por arraste no celular.
    document.querySelectorAll(".galeria-destaque").forEach((gallery) => {
        let startX = 0;
        gallery.addEventListener("touchstart", (event) => { startX = event.changedTouches[0].screenX; }, { passive: true });
        gallery.addEventListener("touchend", (event) => {
            const delta = event.changedTouches[0].screenX - startX;
            if (Math.abs(delta) > 45 && window.bootstrap) {
                const carousel = bootstrap.Carousel.getOrCreateInstance(gallery);
                delta < 0 ? carousel.next() : carousel.prev();
            }
        }, { passive: true });
    });
});