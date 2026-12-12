document.querySelectorAll(".toggle-pass").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const input = document.getElementById(btn.dataset.target);
    const duke_u_fshehur = input.type === "password";
    input.type = duke_u_fshehur ? "text" : "password";
    btn.textContent = duke_u_fshehur ? "Hide" : "Show";
    btn.setAttribute("aria-pressed", duke_u_fshehur);
    });
});

function vendosGabim(id, mesazhi) {
    document.getElementById(id).textContent = mesazhi;
}

function pastroGabimet(forma) {
    forma.querySelectorAll(".error").forEach(function (el) { el.textContent = ""; });
}

function shfaqMesazh(el, tipi, tekst) {
    el.className = "form-message show " + tipi;
    el.textContent = tekst;
}

function emailIVlefshem(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();
        pastroGabimet(loginForm);

        const email = document.getElementById("email").value.trim();
        const fjalekalimi = document.getElementById("password").value;
        const mesazhi = document.getElementById("formMsg");
        let ok = true;

        if (!emailIVlefshem(email)) {
            vendosGabim("emailErr", "Enter a valid email address.");
            ok = false;
        }
        if (fjalekalimi.length < 8) {
            vendosGabim("passErr","The password must have at least 8 characters.");
            ok = false;
        }

        if (ok) {
            shfaqMesazh(mesazhi, "ok", "Logged in successfully (demo).");
        } else {
            shfaqMesazh(mesazhi, "fail", "Please check the highlighted fields.");
        }
    });
}