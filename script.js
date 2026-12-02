document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  function fecharMenu() {
    if (!menuToggle || !mainNav) return;

    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  }

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const aberto = mainNav.classList.toggle("is-open");

      menuToggle.setAttribute("aria-expanded", String(aberto));
      menuToggle.setAttribute(
        "aria-label",
        aberto ? "Fechar menu" : "Abrir menu"
      );
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", fecharMenu);
    });

    document.addEventListener("click", (event) => {
      const clicouDentro =
        mainNav.contains(event.target) ||
        menuToggle.contains(event.target);

      if (!clicouDentro) {
        fecharMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        fecharMenu();
      }
    });
  }

  // ANO AUTOMÁTICO NO RODAPÉ
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  // ROLAGEM SUAVE
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const destino = link.getAttribute("href");

      if (!destino || destino === "#") return;

      const elemento = document.querySelector(destino);

      if (elemento) {
        event.preventDefault();

        elemento.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });
});
