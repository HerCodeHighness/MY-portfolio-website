// ---------- Theme toggle (remembers your choice) ----------
const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");

function setTheme(theme) {
  root.dataset.theme = theme;
  const dark = theme === "dark";
  toggle.textContent = dark ? "Light mode" : "Dark mode";
  toggle.setAttribute("aria-pressed", String(dark));
}

let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) { /* storage unavailable */ }
setTheme(saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

toggle.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// ---------- Highlight the nav link of the section on screen ----------
const links = document.querySelectorAll("nav a");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id));
    }
  });
}, { rootMargin: "-30% 0px -60% 0px" });
document.querySelectorAll("main section").forEach((s) => observer.observe(s));

// ---------- Contact form validation ----------
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function check(id, message, isValid) {
  const input = document.getElementById(id);
  const error = document.getElementById(id + "-error");
  const ok = isValid(input.value.trim());
  error.textContent = ok ? "" : message;
  input.setAttribute("aria-invalid", String(!ok));
  return ok;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const results = [
    check("name", "Enter your name.", (v) => v.length > 0),
    check("email", "Enter a valid email address, like name@example.com.", (v) => EMAIL_RE.test(v)),
    check("message", "Write a message of at least 10 characters.", (v) => v.length >= 10),
  ];
  if (results.includes(false)) {
    status.textContent = "";
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const body = `${form.message.value.trim()}\n\nFrom: ${name} (${email})`;
  window.location.href = "mailto:shrinidhibpai26@gmail.com?subject=" +
    encodeURIComponent("Portfolio message from " + name) + "&body=" + encodeURIComponent(body);
  status.textContent = "Your email app should open with the message ready to send.";
  form.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
