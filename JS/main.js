const menuBtn = document.getElementById("menuToggle");
const menu = document.getElementById("mainNav");

if (menuBtn && menu) {
  menuBtn.addEventListener("click", function () {
    const isOApen = mainNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", isOApen);
    });
}

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
