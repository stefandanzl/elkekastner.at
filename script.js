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

// Nav-Link des aktuellen Bereichs im Header hervorheben (Scroll-Spy)
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".primary-nav .nav-list a");
const headerHeight = 72;

let ticking = false;

function updateActiveLink() {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      const y = window.scrollY + headerHeight + 140;
      let current = null;

      sections.forEach((section) => {
        if (section.offsetTop <= y) {
          current = section;
        }
      });

      if (current) {
        const id = current.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }

      ticking = false;
    });
    ticking = true;
  }
}

window.addEventListener("scroll", updateActiveLink, { passive: true });
updateActiveLink();
