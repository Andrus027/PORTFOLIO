const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  menuButton.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navLinks.classList.remove("is-open");
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();

const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");
const fields = [
  { input: document.querySelector("#name"), error: document.querySelector("#name-error"), message: "Please enter your name." },
  { input: document.querySelector("#email"), error: document.querySelector("#email-error"), message: "Please enter a valid email address." },
  { input: document.querySelector("#message"), error: document.querySelector("#message-error"), message: "Please add a short note about your project." },
];

function validateField(field) {
  const valid = field.input.validity.valid && field.input.value.trim() !== "";
  field.input.setAttribute("aria-invalid", String(!valid));
  field.error.textContent = valid ? "" : field.message;
  return valid;
}

fields.forEach((field) => {
  field.input.addEventListener("input", () => {
    if (field.input.hasAttribute("aria-invalid")) validateField(field);
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  status.textContent = "";
  const invalidFields = fields.filter((field) => !validateField(field));

  if (invalidFields.length > 0) {
    invalidFields[0].input.focus();
    return;
  }

  status.textContent = `Thanks, ${fields[0].input.value.trim()}! Your note is ready. This demo form doesn't send messages yet.`;
  form.reset();
  fields.forEach((field) => {
    field.input.removeAttribute("aria-invalid");
    field.error.textContent = "";
  });
});
