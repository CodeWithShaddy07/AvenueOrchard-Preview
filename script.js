/* ==========================================================================
   Avenue Orchard — Interactive Behavior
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
        const shouldShow =
          selectedCategory === "all" || cardCategory === selectedCategory;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  // Inquiry form validation & visible confirmation
  if (inquiryForm && formFeedback) {
    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameInput = document.getElementById("visitor-name");
      const contactInput = document.getElementById("visitor-email");
      const messageInput = document.getElementById("visitor-message");

      const name = nameInput ? nameInput.value.trim() : "";
      const contact = contactInput ? contactInput.value.trim() : "";
      const message = messageInput ? messageInput.value.trim() : "";

      if (!name || !contact || !message) {
        formFeedback.hidden = false;
        formFeedback.className = "form-feedback is-error";
        formFeedback.textContent =
          "Please fill in your name, contact info, and order or visit details before sending.";
        if (!name && nameInput) nameInput.focus();
        else if (!contact && contactInput) contactInput.focus();
        else if (!message && messageInput) messageInput.focus();
        return;
      }

      const subject = encodeURIComponent(`Orchard Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nContact: ${contact}\n\nInquiry:\n${message}`,
      );

      formFeedback.hidden = false;
      formFeedback.className = "form-feedback is-success";
      formFeedback.innerHTML =
        `Thank you, <strong>${name}</strong>! Your inquiry is ready to send. ` +
        `<a href="mailto:ronnieappleseed1@gmail.com?subject=${subject}&body=${body}">Click here to open in your email app</a> ` +
        `or call/text <a href="tel:+17155635874">(715) 563-5874</a>.`;

      inquiryForm.reset();
    });
  }
})();
