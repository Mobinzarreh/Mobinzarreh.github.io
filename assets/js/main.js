// Mobile menu toggle and the footer year. Nothing else runs on the site.
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }
  // links to other sites (news, LinkedIn, papers, GitHub) open in a new tab; links between pages stay in this one
  document.querySelectorAll('a[href^="http"]').forEach((link) => {
    if (new URL(link.href).host !== location.host) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
