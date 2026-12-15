"use strict";

// Replace this sample number with the company WhatsApp number in international format.
// Use digits only, including the country code, without a leading plus sign.
const WHATSAPP_PHONE = "15550100100";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

if (menuButton && navigation) {
  const menuLabel = menuButton.querySelector(".sr-only");
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
    if (menuLabel) menuLabel.textContent = "Open navigation menu";
  };

  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    navigation.classList.toggle("is-open", !isExpanded);
    if (menuLabel) menuLabel.textContent = isExpanded ? "Open navigation menu" : "Close navigation menu";
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

document.querySelectorAll(".whatsapp-float").forEach((link) => {
  link.href = `https://wa.me/${WHATSAPP_PHONE}`;
});

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const enquiryForm = document.querySelector("#enquiry-form");
if (enquiryForm instanceof HTMLFormElement) {
  const status = document.querySelector("#form-status");
  const fields = ["name", "email", "phone", "subject", "message"]
    .map((name) => enquiryForm.elements.namedItem(name))
    .filter((field) => field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement);
  const phoneField = enquiryForm.elements.namedItem("phone");

  const setError = (field, message) => {
    const error = document.querySelector(`#${field.id}-error`);
    field.setAttribute("aria-invalid", String(Boolean(message)));
    if (error) error.textContent = message;
  };

  fields.forEach((field) => {
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") setError(field, "");
    });
  });

  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (status) status.textContent = "";

    fields.forEach((field) => setError(field, ""));
    const textFieldRules = [
      ["name", 2],
      ["subject", 3],
      ["message", 10],
    ];
    textFieldRules.forEach(([name, minimumLength]) => {
      const field = enquiryForm.elements.namedItem(name);
      if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)) return;
      field.setCustomValidity("");
      const trimmedValue = field.value.trim();
      if (!trimmedValue) {
        field.setCustomValidity("Please fill in this field.");
      } else if (trimmedValue.length < minimumLength) {
        field.setCustomValidity(`Please enter at least ${minimumLength} characters.`);
      }
    });

    if (phoneField instanceof HTMLInputElement) {
      phoneField.setCustomValidity("");
      const phoneValue = phoneField.value.trim();
      if (phoneValue) {
        const phoneDigits = phoneValue.replace(/\D/g, "");
        if (!/^[+0-9().\s-]+$/.test(phoneValue) || phoneDigits.length < 7 || phoneDigits.length > 15) {
          phoneField.setCustomValidity("Enter a valid phone number with 7 to 15 digits.");
        }
      }
    }

    const invalidField = fields.find((field) => !field.validity.valid);
    if (invalidField) {
      fields.forEach((field) => {
        if (!field.validity.valid) {
          setError(field, field.validationMessage || "Please check this field.");
        }
      });
      if (status) status.textContent = "Please correct the highlighted fields and try again.";
      invalidField.focus();
      return;
    }

    const formData = new FormData(enquiryForm);
    const message = [
      "Hello Sample Company, I’d like to make an enquiry.",
      "",
      `Name: ${String(formData.get("name")).trim()}`,
      `Email: ${String(formData.get("email")).trim()}`,
      `Phone: ${String(formData.get("phone")).trim()}`,
      `Subject: ${String(formData.get("subject")).trim()}`,
      "",
      `Message: ${String(formData.get("message")).trim()}`,
    ].join("\n");
    const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
    window.location.assign(whatsappUrl);
  });
}
