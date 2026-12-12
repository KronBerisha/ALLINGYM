/* ==========================================================
   main.js - kodi i përbashkët për të gjitha faqet
   1. Menyja hamburger (celular)
   2. Viti automatik në footer
   ========================================================== */

// 1. Hap / mbyll menynë në ekrane të vogla
const menuBtn = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuBtn && mainNav) {
  menuBtn.addEventListener("click", function () {
    const isOpen = mainNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", isOpen);
  });
}

// 2. Viti i tanishëm në footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
