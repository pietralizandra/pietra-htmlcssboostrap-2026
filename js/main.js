/* Interações e animações do site */
document.addEventListener("DOMContentLoaded", () => {
  // Revela seções e cards suavemente conforme entram na tela.
  const revealTargets = document.querySelectorAll(".secao, .stats, .citacao, .card-foto, .foto-grande, #detalhes .painel, #s-detalhes .painel");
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

  // Devolve o menu colapsável da página (Meio ambiente ou Sustentabilidade) em que o link está.
  const menuDe = (link) => {
    const pagina = link.closest("div[data-pagina]");
    return pagina && pagina.querySelector(".navbar-collapse");
  };

  // O botão/link "Sobre" rola suavemente até a seção nas duas páginas.
  document.querySelectorAll("a.link-sobre").forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      const menu = menuDe(link);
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

  // Links do menu Explorar: rolagem suave até a seção escolhida.
  document.querySelectorAll(".navbar-collapse .dropdown-item[href^='#']").forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      const dropdown = link.closest(".dropdown");
      const toggle = dropdown && dropdown.querySelector("[data-bs-toggle='dropdown']");
      if (toggle && window.bootstrap) bootstrap.Dropdown.getOrCreateInstance(toggle).hide();
      const menu = menuDe(link);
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
  document.querySelectorAll(".navbar-collapse > .navbar-nav > .nav-item > .nav-link[href^='#']").forEach((link) => {
    link.addEventListener("click", () => {
      const menu = menuDe(link);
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

  // Troca entre as duas páginas (Meio ambiente / Sustentabilidade) dentro do mesmo index.html.
  const paginas = {
    amb: { el: document.getElementById("pagina-meio-ambiente"), menu: "#menuNav", titulo: "Meio Ambiente" },
    sust: { el: document.getElementById("pagina-sustentabilidade"), menu: "#s-menuNav", titulo: "Sustentabilidade" }
  };
  let atual = null;

  const paginaDoHash = () => {
    const hash = location.hash;
    return hash === "#sustentabilidade" || hash.startsWith("#s-") ? "sust" : "amb";
  };

  const mostrarPagina = (nome) => {
    if (nome === atual) return;
    atual = nome;
    Object.keys(paginas).forEach((chave) => { paginas[chave].el.hidden = chave !== nome; });
    document.title = paginas[nome].titulo;
    // O destaque do menu ao rolar passa a acompanhar o menu da página visível.
    if (window.bootstrap) {
      const antigo = bootstrap.ScrollSpy.getInstance(document.body);
      if (antigo) antigo.dispose();
      new bootstrap.ScrollSpy(document.body, { target: paginas[nome].menu, smoothScroll: true });
    }
  };

  document.querySelectorAll("a[data-pagina]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const nome = link.dataset.pagina;
      mostrarPagina(nome);
      history.pushState(null, "", nome === "sust" ? "#sustentabilidade" : "#inicio");
      window.scrollTo({ top: 0, behavior: "instant" });
    });
  });

  window.addEventListener("hashchange", () => mostrarPagina(paginaDoHash()));

  mostrarPagina(paginaDoHash());
  if (location.hash && paginaDoHash() === "sust") {
    const alvo = document.querySelector(location.hash);
    if (alvo) alvo.scrollIntoView();
  }
});