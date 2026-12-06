document.querySelectorAll(".toggle-pass").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const input = document.getElementById(btn.dataset.target);
    const duke_u_fshehur = input.type === "password";
    input.type = duke_u_fshehur ? "text" : "password";
    btn.textContent = duke_u_fshehur ? "Hide" : "Show";
    btn.setAttribute("aria-pressed", duke_u_fshehur);
    });
});