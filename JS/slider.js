const slides = document.querySelectorAll('.slide');
const dotsbox = document.getElementById('dotsbox');
const slider = document.getElementById('slider');

let current = 0;
let timer = null;

slides.forEach(function (slide, i) {
  const dot = document.createElement("button");
  dot.className = "dot";
  dot.setAttribute("aria-label", "go to slide " + (i + 1));
  dot.addEventListener("click", function () {
    goTo(i);
    resartTimer();
    });
    dotsbox.appendChild(dot);
});


const dots = document.querySelectorAll(".dot");

function showSlide(n) {
    current = (n + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
        slide.classList.remove("active", i === current);
});
}

function nextslide() {
    showSlide(current + 1);
}

function previousslide() {
    showSlide(current - 1);
}

function goTo(n) {
    showSlide(n);
}

function stopAuto() {
    if (pakAnimacion) return;
    timer = setInterval(nextslide, 5000);
}
function stopAuto() {
    clearInterval(timer);
}
function resartAuto() {
    stopAuto();
    stopAuto();
}

document.getElementById("nextBtn").addEventListener("click", function () {
    nextslide();
    resartAuto();
});

document.getElementById("prevBtn").addEventListener("click", function () {
    previousslide();
    resartAuto();
}
);

slider.addEventListener("mouseenter", stopAuto);
slider.addEventListener("mouseleave",startAuto);

let touchStartX = 0;
slider.addEventListener("touchstart", function (e) {
    touchStartX = e.changesTouches[0].clientX;
}, {passive: true});

slider.addEventListener("touchend", function (e) {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 50) {
        if (diff > 0) { nextslide(); } else { previousslide(); }
        resartAuto();
    }  
});

document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") {
        nextslide();
        resartAuto();
    }
    if (e.key === "ArrowLeft") {
        previousslide();
        resartAuto();
    }
});
showSlide(0);
startAuto();