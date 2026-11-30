(function () {
  const slides = document.querySelectorAll(".hero__slide");
  const dots = document.querySelectorAll(".hero__dot");
  const counterCurrent = document.querySelector(".hero__counter-current");
  let index = 0;
  let timer;

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function goTo(i) {
    if (!slides.length) return;
    index = (i + slides.length) % slides.length;
    slides.forEach((s, j) => s.classList.toggle("is-active", j === index));
    dots.forEach((d, j) => d.classList.toggle("is-active", j === index));
    if (counterCurrent) counterCurrent.textContent = pad(index + 1);
  }

  function startAutoplay() {
    if (timer) clearInterval(timer);
    if (slides.length) timer = setInterval(() => goTo(index + 1), 6000);
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goTo(Number(dot.dataset.slide));
      startAutoplay();
    });
  });

  const hero = document.querySelector(".hero");
  if (hero && slides.length) {
    hero.addEventListener("mouseenter", () => timer && clearInterval(timer));
    hero.addEventListener("mouseleave", startAutoplay);
    startAutoplay();
  }

  document.querySelectorAll(".service-card").forEach((card) => {
    card.addEventListener("mouseenter", () => {
      document.querySelectorAll(".service-card").forEach((c) => c.classList.remove("is-active"));
      card.classList.add("is-active");
    });
  });

  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (!link.parentElement.classList.contains("has-sub") || link.closest(".submenu")) {
          navLinks.classList.remove("is-open");
        }
      });
    });
  }

  document.querySelectorAll(".has-sub > a").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (window.matchMedia("(max-width: 900px)").matches) {
        e.preventDefault();
        link.parentElement.classList.toggle("is-open");
      }
    });
  });

  const searchModal = document.getElementById("search-modal");
  const searchInput = document.getElementById("search-input");
  const searchResults = document.getElementById("search-results");
  const catalog = [
    { title: "Home", url: "index.html", text: "creative construction homepage" },
    { title: "About Us", url: "about.html", text: "company story integrity years" },
    { title: "Services", url: "services.html", text: "contracting commercial industrial homes" },
    { title: "General Contracting", url: "service-general.html", text: "project leadership" },
    { title: "Commercial Construction", url: "service-commercial.html", text: "offices retail" },
    { title: "Industrial Construction", url: "service-industrial.html", text: "warehouse plant" },
    { title: "Custom Home Builds", url: "service-homes.html", text: "residential" },
    { title: "Renovation and Remodel", url: "service-renovation.html", text: "remodel" },
    { title: "Projects", url: "projects.html", text: "portfolio gallery" },
    { title: "Harbor Point Offices", url: "project-harbor.html", text: "commercial waterfront" },
    { title: "Apex Distribution Hub", url: "project-apex.html", text: "industrial warehouse" },
    { title: "Ridge House", url: "project-ridge.html", text: "custom home" },
    { title: "Metro Station Works", url: "project-metro.html", text: "infrastructure" },
    { title: "Blog", url: "blog.html", text: "advice news" },
    { title: "Commercial Build Trends", url: "blog-trends.html", text: "trends" },
    { title: "Stress-Free Renovation", url: "blog-renovation.html", text: "home renovation" },
    { title: "Site Safety", url: "blog-safety.html", text: "safety practices" },
    { title: "Our Team", url: "team.html", text: "engineers" },
    { title: "Pricing", url: "pricing.html", text: "plans packages" },
    { title: "Testimonials", url: "testimonials.html", text: "client reviews" },
    { title: "Contact", url: "contact.html", text: "get in touch quote" }
  ];

  function renderSearch(query) {
    if (!searchResults) return;
    const q = query.trim().toLowerCase();
    const matches = q
      ? catalog.filter((item) => (item.title + " " + item.text).toLowerCase().includes(q))
      : catalog.slice(0, 6);
    if (!matches.length) {
      searchResults.innerHTML = "<p>No pages match that search.</p>";
      return;
    }
    searchResults.innerHTML = matches
      .map((item) => `<a href="${item.url}">${item.title}</a>`)
      .join("");
  }

  function openModal(modal) {
    if (!modal) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll("[data-open-search]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(searchModal);
      renderSearch("");
      searchInput?.focus();
    });
  });

  searchInput?.addEventListener("input", () => renderSearch(searchInput.value));

  const videoModal = document.getElementById("video-modal");
  document.querySelectorAll("[data-open-video]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(videoModal));
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.closest(".modal")));
  });

  document.querySelectorAll(".modal").forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal.is-open").forEach(closeModal);
    }
  });

  document.querySelectorAll(".filter").forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("is-active", b === button));
      document.querySelectorAll("[data-category]").forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.hidden = !show;
      });
    });
  });

  function bindForm(form, successId) {
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const success = document.getElementById(successId);
      let valid = true;
      form.querySelectorAll("[required]").forEach((field) => {
        const error = field.parentElement.querySelector(".form__error");
        if (!field.value.trim()) {
          valid = false;
          if (error) error.textContent = "This field is required.";
        } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
          valid = false;
          if (error) error.textContent = "Enter a valid email.";
        } else if (error) {
          error.textContent = "";
        }
      });
      if (!valid) return;
      form.reset();
      if (success) success.classList.add("is-visible");
    });
  }

  const plan = new URLSearchParams(location.search).get("plan");
  const planSelect = document.getElementById("plan-select");
  if (plan && planSelect) planSelect.value = plan;

  bindForm(document.getElementById("contact-form"), "contact-success");
  bindForm(document.querySelector(".newsletter"), "newsletter-success");
})();