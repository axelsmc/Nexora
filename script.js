(() => {
  const toggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".navigation");
  const closeMenu = () => {
    toggle?.setAttribute("aria-expanded", "false");
    navigation?.classList.remove("is-open");
  };

  toggle?.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    navigation?.classList.toggle("is-open", !isOpen);
  });
  navigation?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    revealItems.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index % 4, 3) * 65}ms`;
      observer.observe(item);
    });
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  document.querySelector("#anio").textContent = new Date().getFullYear();

  const form = document.querySelector("#formulario-contacto");
  const status = document.querySelector("#formulario-estado");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const name = String(values.get("nombre")).trim();
    const email = String(values.get("correo")).trim();
    const service = String(values.get("servicio")).trim();
    const message = String(values.get("mensaje")).trim();
    const body = `Hola, soy ${name}.\n\nMi correo: ${email}\nServicio de interés: ${service}\n\nSobre mi proyecto:\n${message}`;
    const whatsappUrl = `https://wa.me/593992713634?text=${encodeURIComponent(body)}`;
    status.textContent = "Abriendo WhatsApp con tu consulta. Revísala y pulsa Enviar para contactarnos.";
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
})();
