function krijoKarten(f) {
    return `
     <article class="card">
      <a class="card-img" href="fitnesi.html?id=${f.id}" aria-label="View ${f.emri}">
       <img src="${f.foto}" alt="Inside ${f.emri}" style="object-position:${f.pozicioni}" loading="lazy">
       </a>
       <div class="card-body">
        <span class="tag">${f.lloji}</span>
        <h3>${f.emri}</h3>
        <p class="card-loc">&#128205; ${f.vendi}</p>
        <p>${f.slogani}</p>
        <a class="card-link" href="fitnesi.html?id=${f.id}">View details →</a>
        </div>
        </article>`;
}

function shfaqKartat(lista, kontenier) {
    if (lista.length === 0) {
        kontenier.innerHTML = '<p class="empty-msg">No gym matches these filters.</p>';
        return;
    }
    kontenier.innerHTML = lista.map(krijoKarten).join("");
}

const kartatBox = document.getElementById("kartat");
if (kartatBox) {
    shfaqKartat(fitnesat, kartatBox);
}

const tabelaBody = document.getElementById("tabelaBody");
const kerkimi = document.getElementById("kerkimi");
const llojiSelect = document.getElementById("lloji");

function shfaqTabelen(lista) {
    tabelaBody.innerHTML = lista
    .map(function (f) {
        return `
         <tr>
          <td><a href="fitnesi.html?id=${f.id}"><strong>${f.emri}</strong></a></td>
          <td>${f.lloji}</td>
          <td>${f.oraTabela}</td>
          <td>${f.cmimiTabela}</td>
         </tr>`;
    })
    .join("");
}

function filtro() {
    const tekst = kerkimi.value.trim().toLowerCase();
    const lloji = llojiSelect.value;

    const rezultati = fitnesat.filter(function (f) {
        const perputhjeEmri = f.emri.toLowerCase().includes(tekst);
        const perputhjeLloji = lloji === "te-gjitha" || f.lloji === lloji;
        return perputhjeEmri && perputhjeLloji;
    });

    shfaqKartat(rezultati, kartatBox);
    shfaqTabelen(rezultati);
}

if (tabelaBody && kerkimi && llojiSelect) {
    const llojet = [...new Set(fitnesat.map(function (f) { return f.lloji; }))];
    llojet.forEach(function (l) {
        llojiSelect.innerHTML += `<option value="${l}">${l}</option>`;
    });

    kerkimi.addEventListener("input", filtro);
    llojiSelect.addEventListener("change", filtro);
    filtro();
}

const detajetBox = document.getElementById("detajet");
if (detajetBox) {
    const id = new URLSearchParams(window.location.search).get("id");
    const f = fitnesat.find(function (x) { return x.id === id; });

    if (!f) {
        detajetBox.innerHTML = `
         <section class="section container">
          <h1>Gym not found</h1>
          <p class="note">Go back to the <a class="accent" href="fitnesat.html">list of gyms</a>.</p>
         </section>`;
    } else {
        document.title = f.emri + " | ALLINGYMS";

        const tjeret = fitnesat.filter(function (x) { return x.id !== f.id; });

        detajetBox.innerHTML = `
         <section class="detail-hero">
          <img src="${f.foto}" alt="Inside ${f.emri}" style="object-position:${f.pozicioni}">
          <div class="detail-hero-text container">
           <p class="breadcrumb"><a href="index.html">Home</a> / <a href="fitnesat.html">Gyms</a> / ${f.emri}</p>
           <span class="tag">${f.lloji}</span>
           <h1>${f.emri}</h1>
           <p>${f.slogani}</p>
          </div>
         </section>
         
         <div class="container detail-layout">
          <div class="detail-main">
           <section class="panel">
            <h2>About this gym</h2>
            <p>${f.pershkrimi}</p>
           </section>
           
           <section class="panel">
            <h2>What it offers</h2>
            <ul class="check-list">
              ${f.sherbimet.map(function (s) { return "<li>" + s + "</li>"; }).join("")}
             </ul>
            </section>
            
            <section class="panel">
             <h2>Prices</h2>
             <div class="table-wrap">
              <table style="min-width:0">
               <thead><tr><th>Plan</th><th>Price</th></tr></thead>
               <tbody>
                ${f.cmimet.map(function (c) { return "<tr><td>" + c.plani + "</td><td>" + c.cmimi + "</td></tr>"; }).join("")}
               </tbody>
              </table>
             </div>
             <p class="note">${f.shenimCmimesh}</p>
            </section>
           </div>
           
           <aside class="detail-aside">
            <section class="panel">
             <h3>Information</h3>
             <dl class="info-list">
              <div><dt>Address</dt><dd>${f.adresa}</dd></div>
              <div><dt>Phone</dt><dd>${f.telefoni}</dd></div>
              ${f.orari.map(function (o) { return "<div><dt>" + o.dita + "</dt><dd>" + o.ora + "</dd></div>"; }).join("")}
             </dl>
             <a class="btn btn-outline btn-block" href="${f.harta}" target="_blank" rel="noopener" style="margin-top:18px">&#128205; Open in Google Maps</a>
            <a class="btn btn-block" href="register.html" style="margin-top:10px">Become a member</a>
          </section>

          <section class="panel">
            <h3>Where the data comes from</h3>
            <ul class="source-list">
              ${f.burimet.map(function (b) { return '<li><a href="' + b.url + '" target="_blank" rel="noopener">' + b.emri + "</a></li>"; }).join("")}
            </ul>
            <p class="note">Checked November 2026. Hours and prices can change, so confirm with the gym.</p>
          </section>

          <section class="panel">
            <h3>Other gyms</h3>
            <div class="mini-gyms">
              ${tjeret.map(function (x) {
                return `<a class="mini-gym" href="fitnesi.html?id=${x.id}">
                  <img src="${x.foto}" alt="${x.emri}" style="object-position:${x.pozicioni}">
                  <span><strong>${x.emri}</strong><br><small class="accent">${x.lloji}</small></span>
                </a>`;
              }).join("")}
            </div>
          </section>
        </aside>
      </div>`;
  }
}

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
    

