(() => {
  "use strict";
  const config = window.NEXORA_CONFIG || {};
  const whatsapp = String(config.whatsappNumber || "573234785960").replace(/\D/g, "");
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  // Menú móvil accesible
  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
      navLinks.classList.toggle("open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
    });
    navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menú");
      navLinks.classList.remove("open");
      document.body.classList.remove("menu-open");
    }));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        menuButton.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("open");
        document.body.classList.remove("menu-open");
      }
    });
  }

  // Animaciones de entrada: fallback si IntersectionObserver no está disponible
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // Filtros del portafolio
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projects = document.querySelectorAll(".project-card");
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      projects.forEach(project => {
        const visible = filter === "all" || project.dataset.category === filter;
        project.classList.toggle("is-hidden", !visible);
      });
    });
    button.setAttribute("aria-pressed", String(button.classList.contains("active")));
  });



  // Abrir las demos dentro de NEXORA, sin navegar a otra pestaña.
  const viewer = document.getElementById("project-viewer");
  const frame = document.getElementById("project-frame");
  const viewerName = document.getElementById("viewer-project-name");
  const backButton = document.getElementById("viewer-back");
  const projectButtons = document.querySelectorAll("[data-project]");
  let previousFocus = null;
  function closeProjectViewer() {
    if (!viewer || !frame) return;
    viewer.classList.remove("is-open");
    viewer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("project-viewer-open");
    frame.src = "about:blank";
    if (previousFocus) previousFocus.focus();
  }
  projectButtons.forEach(button => button.addEventListener("click", () => {
    if (!viewer || !frame) return;
    previousFocus = button;
    viewerName.textContent = button.dataset.title || "PROYECTO";
    frame.src = button.dataset.project;
    viewer.classList.add("is-open");
    viewer.setAttribute("aria-hidden", "false");
    document.body.classList.add("project-viewer-open");
    backButton.focus();
  }));
  if (backButton) backButton.addEventListener("click", closeProjectViewer);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && viewer && viewer.classList.contains("is-open")) closeProjectViewer();
  });

  // Formulario: abre WhatsApp con el contenido escrito; no guarda datos en un servidor.
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      if (!whatsapp) {
        status.textContent = "El contacto de WhatsApp aún no está configurado.";
        return;
      }
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const service = String(data.get("service") || "").trim();
      const message = String(data.get("message") || "").trim();
      const body = [
        "Hola, NEXORA Digital. Quiero consultar por un proyecto.",
        "",
        `Nombre: ${name}`,
        email ? `Correo: ${email}` : "",
        `Servicio: ${service}`,
        `Idea: ${message}`
      ].filter(Boolean).join("\n");
      const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(body)}`;
      const opened = window.open(url, "_blank", "noopener,noreferrer");
      if (opened) {
        status.textContent = "Se abrió WhatsApp con tu mensaje. Revísalo y pulsa enviar allí.";
      } else {
        status.textContent = "Tu navegador bloqueó la ventana. Permite las ventanas emergentes e inténtalo de nuevo.";
      }
    });
  }

  const phoneLink = document.getElementById("phone-link");
  if (phoneLink && whatsapp) phoneLink.href = `https://wa.me/${whatsapp}`;
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
