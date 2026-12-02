/* ==========================================================================
   Avenue Orchard Redesign Concept — Interactive Behavior
   ========================================================================== */

(function () {
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");
  const filterTabs = document.querySelectorAll(".filter-tab");
  const productCards = document.querySelectorAll(".product-card");
  const inquiryForm = document.getElementById("inquiry-form");
  const formFeedback = document.getElementById("form-feedback");

  // Responsive mobile navigation toggle
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });
  }

  // Category filtering for product cards
  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const selectedCategory = tab.getAttribute("data-category") || "all";

      filterTabs.forEach((btn) => {
        const isCurrent = btn === tab;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-selected", String(isCurrent));
      });

      productCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        const shouldShow = selectedCategory === "all" || cardCategory === selectedCategory;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  // Demo inquiry preview submission (no live backend connected yet)
  if (inquiryForm && formFeedback) {
    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("visitor-name");
      const name = nameInput ? nameInput.value.trim() : "";

      formFeedback.textContent = name
        ? `Demo preview: Inquiry ready for ${name}. Once approved, we can route submissions directly to your email or keep simple phone/Facebook contact.`
        : "Demo preview: Inquiry ready. Once approved, we can route submissions directly to your email or keep simple phone/Facebook contact.";
      inquiryForm.reset();
    });
  }
})();