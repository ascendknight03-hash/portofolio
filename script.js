(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const skillCards = document.querySelectorAll(".skill-card");
  const projectFilterButtons = document.querySelectorAll(".project-filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const lightbox = document.getElementById("imageLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxTriggers = document.querySelectorAll("[data-lightbox-src]");
  const yearNow = document.getElementById("yearNow");

  if (yearNow) {
    yearNow.textContent = String(new Date().getFullYear());
  }

  // Restore saved theme safely (handles restricted storage environments)
  try {
    const savedTheme = localStorage.getItem("alfio-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      root.setAttribute("data-theme", savedTheme);
    }
  } catch (_) {
    // Ignore storage access errors
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("alfio-theme", next);
      } catch (_) {
        // Ignore storage access errors
      }
    });
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.getAttribute("data-filter") || "all";

      filterButtons.forEach(function (btn) {
        const isActive = btn === button;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });

      skillCards.forEach(function (card) {
        const category = card.getAttribute("data-category");
        const shouldShow = filter === "all" || category === filter;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  projectFilterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.getAttribute("data-project-filter") || "all";

      projectFilterButtons.forEach(function (btn) {
        const isActive = btn === button;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });

      projectCards.forEach(function (card) {
        const category = card.getAttribute("data-project-category");
        const shouldShow = filter === "all" || category === filter;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.hidden = true;
    lightboxImg.setAttribute("src", "");
    lightboxImg.setAttribute("alt", "");
    document.body.style.overflow = "";
  }

  lightboxTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      if (!lightbox || !lightboxImg || !lightboxTitle) return;
      const src = trigger.getAttribute("data-lightbox-src") || "";
      const title = trigger.getAttribute("data-lightbox-title") || "Pratinjau Proyek";
      lightboxImg.setAttribute("src", src);
      lightboxImg.setAttribute("alt", title);
      lightboxTitle.textContent = title;
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", function (event) {
      if (event.target && event.target.hasAttribute("data-lightbox-close")) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });
})();
