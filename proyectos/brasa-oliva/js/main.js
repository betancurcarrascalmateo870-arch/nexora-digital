(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
  }));

  const filters = document.querySelectorAll(".filter");
  const dishes = document.querySelectorAll(".dish");
  filters.forEach(button => button.addEventListener("click", () => {
    filters.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const category = button.dataset.filter;
    dishes.forEach(dish => {
      dish.hidden = category !== "todos" && dish.dataset.category !== category;
    });
  }));

  const number = window.RESTAURANT_CONFIG?.whatsappNumber || "";
  const message = window.RESTAURANT_CONFIG?.whatsappMessage || "Hola, quiero hacer una reserva.";
  const reserve = document.getElementById("reserve-link");
  if (reserve && /^\d{10,15}$/.test(number) && !number.endsWith("000000")) {
    reserve.href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  } else if (reserve) {
    reserve.href = "https://wa.me/?text=" + encodeURIComponent(message);
    reserve.addEventListener("click", event => {
      if (!number || number.endsWith("000000")) {
        event.preventDefault();
        alert("Esta es una demo: configura el número de WhatsApp en js/config.js antes de publicar.");
      }
    });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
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
})();