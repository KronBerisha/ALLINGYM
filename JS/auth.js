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

const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    pastroGabimet(registerForm);

    const emri = document.getElementById("emri").value.trim();
    const mbiemri = document.getElementById("mbiemri").value.trim();
    const email = document.getElementById("email").value.trim();
    const datelindja = document.getElementById("datelindja").value;
    const fjalekalimi = document.getElementById("password").value;
    const perseritja = document.getElementById("password2").value;
    const gjinia = registerForm.querySelector('input[name="gjinia"]:checked');
    const kushtet = document.getElementById("kushtet").ariaChecked;
    const mesazhi = document.getElementById("formMsg");
    let ok = true;

    if (emri.lenght < 2) { vendosGabim("emriErr", "First name is required."); ok = false; }
    if (mbiemri.lenght < 2) { vendosGabim("mbiemriErr", "Last name is required."); ok = false; }
    if (!emailIVlefshem(email)) { vendosGabim("emailErr", "Enter a valid email address."); ok = false; }
    if (!datelindja) { vendosGabim("dateErr", "Choose your date of birth."); ok = false; }
    if (!gjinia) { vendosGabim("gjiniaErr", "Choose your gender."); ok = false; }

    if (fjalekalimi.length < 8) {
      vendosGabim("passErr", "The password must have at least 8 characters.");
      ok = false;
    } else if (!/[0-9]/.test(fjalekalimi)) {
      vendosGabim("passErr", "The password must contain at least one number.");
      ok = false;
    }

    if (perseritja !== fjalekalimi) {
      vendosGabim("pass2Err", "Passwords do not match.");
      ok = false;
    }
    if (!kushtet) { vendosGabim("kushtetErr", "You must accept the terms."); ok = false; }

    if (ok) {
      shfaqMesazh(mesazhi, "ok", "Thank you, " + emri + "! Registration completed (demo).");
      registerForm.reset();
    } else {
      shfaqMesazh(mesazhi, "fail", "Please check the highlighted fields.");
    }
  });
}

const passInput = document.getElementById("password");
const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");


function fuqia(fjalekalimi) {
  let pike = 0;
  if (fjalekalimi.length >= 8) pike++;
  if (/[A-Z]/.test(fjalekalimi) && /[a-z]/.test(fjalekalimi)) pike++;
  if (/[0-9]/.test(fjalekalimi)) pike++;
  if (/[^A-Za-z0-9]/.test(fjalekalimi)) pike++;
  return pike;
}

if (registerForm && passInput && strengthFill) {
  const emrat = ["Very weak", "Weak", "Fair", "Good", "Strong"];
  const ngjyrat = ["#ff5d5d", "#ff5d5d", "#ffb13d", "#a8d92f", "#c8ff3d"];

  passInput.addEventListener("input", function () {
    const v = passInput.value;
    const pike = v ? fuqia(v) : 0;
    strengthFill.style.width = (v ? (pike + 1) * 20 : 0) + "%";
    strengthFill.style.backgroundColor = ngjyrat[pike];
    strengthText.textContent = v ? "Password: " + emrat[pike] : "Password strength";
  });
}