const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

function showError(id, message) {
  document.getElementById(id).textContent = message;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let valid = true;

  showError("nameError", "");
  showError("emailError", "");
  showError("messageError", "");

  if (name.length < 2) {
    showError("nameError", "Please enter a name with at least 2 characters.");
    valid = false;
  }
  if (!emailPattern.test(email)) {
    showError("emailError", "Please enter a valid email address.");
    valid = false;
  }
  if (message.length < 10) {
    showError("messageError", "Please enter a message of at least 10 characters.");
    valid = false;
  }

  status.classList.toggle("success", valid);
  status.textContent = valid
    ? "Your message passed validation. To receive messages, connect this form to Formspree or another form backend before publishing."
    : "Please correct the highlighted fields and try again.";
});
