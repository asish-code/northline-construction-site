"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    primaryNav.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("nav-open", !isOpen);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      primaryNav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      primaryNav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      menuToggle.focus();
    }
  });
}

document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const filterButtons = document.querySelectorAll("[data-filter]");
const portfolioCards = document.querySelectorAll("[data-category]");
const filterEmpty = document.querySelector("[data-filter-empty]");

if (filterButtons.length && portfolioCards.length) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;
      let visibleCount = 0;

      filterButtons.forEach((filterButton) => {
        const selected = filterButton === button;
        filterButton.classList.toggle("is-selected", selected);
        filterButton.setAttribute("aria-pressed", String(selected));
      });

      portfolioCards.forEach((card) => {
        const isVisible = selectedFilter === "all" || card.dataset.category === selectedFilter;
        card.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
      });

      if (filterEmpty) filterEmpty.hidden = visibleCount > 0;
    });
  });
}

const inquiryForm = document.querySelector("[data-inquiry-form]");

if (inquiryForm) {
  const formStatus = inquiryForm.querySelector("[data-form-status]");
  const requiredFields = ["name", "email", "project", "message"];
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let firstInvalidField = null;

    requiredFields.forEach((name) => {
      const field = inquiryForm.elements.namedItem(name);
      const error = inquiryForm.querySelector(`[data-error-for="${name}"]`);
      let message = "";

      if (!field.value.trim()) {
        message = "Please complete this field.";
      } else if (name === "name" && field.value.trim().length < 2) {
        message = "Please enter at least two characters.";
      } else if (name === "email" && !emailPattern.test(field.value.trim())) {
        message = "Please enter a valid email address.";
      } else if (name === "message" && field.value.trim().length < 20) {
        message = "Please add a little more detail (at least 20 characters).";
      }

      field.setAttribute("aria-invalid", String(Boolean(message)));
      error.textContent = message;
      if (message && !firstInvalidField) firstInvalidField = field;
    });

    const consent = inquiryForm.elements.namedItem("consent");
    consent.setAttribute("aria-invalid", String(!consent.checked));
    if (!consent.checked && !firstInvalidField) firstInvalidField = consent;

    if (firstInvalidField) {
      firstInvalidField.focus();
      formStatus.textContent = "Please check the highlighted fields before continuing.";
      formStatus.className = "form-note is-error";
      return;
    }

    const data = new FormData(inquiryForm);
    const subject = `Project enquiry from ${data.get("name").trim()}`;
    const body = [
      `Name: ${data.get("name").trim()}`,
      `Email: ${data.get("email").trim()}`,
      `Phone: ${data.get("phone").trim() || "Not provided"}`,
      `Project: ${data.get("project")}`,
      `Location: ${data.get("location").trim() || "Not provided"}`,
      `Timing: ${data.get("timing") || "Not specified"}`,
      "",
      "Project details:",
      data.get("message").trim()
    ].join("\n");
    const mailto = `mailto:hello@northline.build?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    formStatus.textContent = "Your email app should open with the enquiry ready to send. If it doesn’t, email hello@northline.build.";
    formStatus.className = "form-note is-success";
    window.location.href = mailto;
  });

  inquiryForm.querySelectorAll("input, select, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") field.removeAttribute("aria-invalid");
      const error = inquiryForm.querySelector(`[data-error-for="${field.name}"]`);
      if (error) error.textContent = "";
    });
  });
}

const estimateForm = document.querySelector("[data-estimate-form]");

if (estimateForm) {
  const estimateResult = estimateForm.querySelector("[data-estimate-result]");
  const areaField = estimateForm.elements.namedItem("area");

  estimateForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const area = Number(areaField.value);
    const minimumArea = Number(areaField.min);
    const maximumArea = Number(areaField.max);

    if (!Number.isFinite(area) || area < minimumArea || area > maximumArea) {
      areaField.setAttribute("aria-invalid", "true");
      areaField.focus();
      estimateResult.innerHTML = "<span>Check your project area</span><strong>Enter 100–20,000 sq. ft.</strong>";
      return;
    }

    areaField.removeAttribute("aria-invalid");
    const baseRate = Number(estimateForm.elements.namedItem("estimate-type").value);
    const finishMultiplier = Number(estimateForm.elements.namedItem("finish").value);
    const lowerBound = Math.round(area * baseRate * finishMultiplier * 0.85 / 1000) * 1000;
    const upperBound = Math.round(area * baseRate * finishMultiplier * 1.15 / 1000) * 1000;
    const formatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

    estimateResult.innerHTML = `<span>Illustrative planning range · USD</span><strong>${formatter.format(lowerBound)} – ${formatter.format(upperBound)}</strong>`;
  });
}
