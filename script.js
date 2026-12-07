// Automatisches Jahr im Footer
document.getElementById("year").textContent = new Date().getFullYear();

// Mobiles Menü toggeln
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".primary-nav");

toggle.addEventListener("click", () => {
  const expanded = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!expanded));
  nav.classList.toggle("open");
});

// Menü schließen nach Klick auf einen Link
document.querySelectorAll(".nav-list a").forEach((link) => {
  link.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  });
});
