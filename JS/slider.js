/* ==========================================================
   slider.js - slider interaktiv (faqja Ballina)
   Funksione: showSlide, nextSlide, prevSlide, goTo
   Veçori: butonat Para/Pas, pikat, shigjetat e tastierës,
           lëvizje automatike (ndalet kur kursori është sipër)
   ========================================================== */

const slides = document.querySelectorAll(".slide");
const dotsBox = document.getElementById("sliderDots");
const slider = document.getElementById("slider");

let current = 0; // indeksi i slajdit që shfaqet tani
let timer = null; // referenca e autoplay

// Krijo një pikë për çdo slajd
slides.forEach(function (slide, i) {
  const dot = document.createElement("button");
  dot.className = "dot";
  dot.setAttribute("aria-label", "Go to slide " + (i + 1));
  dot.addEventListener("click", function () {
    goTo(i);
    restartAuto();
  });
  dotsBox.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

// Shfaq slajdin me indeks n dhe fsheh të tjerët
function showSlide(n) {
  current = (n + slides.length) % slides.length; // kthehet në fillim/fund
  slides.forEach(function (slide, i) {
    slide.classList.toggle("active", i === current);
  });
  dots.forEach(function (dot, i) {
    dot.classList.toggle("active", i === current);
  });
}

function nextSlide() { showSlide(current + 1); }
function prevSlide() { showSlide(current - 1); }
function goTo(n) { showSlide(n); }

// Respekto përdoruesit që kanë çaktivizuar animacionet në sistem
const pakAnimacion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Autoplay çdo 5 sekonda
function startAuto() {
  if (pakAnimacion) return;
  timer = setInterval(nextSlide, 5000);
}
function stopAuto() { clearInterval(timer); }
function restartAuto() { stopAuto(); startAuto(); }

// Ngjarjet (events)
document.getElementById("nextBtn").addEventListener("click", function () {
  nextSlide();
  restartAuto();
});
document.getElementById("prevBtn").addEventListener("click", function () {
  prevSlide();
  restartAuto();
});

slider.addEventListener("mouseenter", stopAuto);
slider.addEventListener("mouseleave", startAuto);

// Swipe (lëvizje me gisht) në celular
let touchStartX = 0;
slider.addEventListener("touchstart", function (e) {
  touchStartX = e.changedTouches[0].clientX;
}, { passive: true });
slider.addEventListener("touchend", function (e) {
  const diff = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(diff) > 50) { // lëvizje e mjaftueshme
    if (diff < 0) { nextSlide(); } else { prevSlide(); }
    restartAuto();
  }
});

document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowRight") { nextSlide(); restartAuto(); }
  if (e.key === "ArrowLeft") { prevSlide(); restartAuto(); }
});

// Fillimi
showSlide(0);
startAuto();
