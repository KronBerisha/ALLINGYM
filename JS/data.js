const NUK_ESHTE = "not published online - ask the gym";

function lidhjaHartes(kerkimi) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(kerkimi);
}

const fitnesat = [
    {
        id: "energym",
        emri: "Energym",
        lloji: "Free Weights & Power",
        slogani: "darkness, iron and pure energy.",
        pershkrimi: "Energym është fitnes ku nëse je seriozisht i përkushtuar, ky vend është për ty.",
        foto: "images/energym.jpg",
        pozicioni: "50% 45%",
        vendi: "Rruga B, Prishtinë",
        adresa: "Rruga B, Prishtinë, Kosovë",
        harta: lidhjaHartes("Energym, Rruga B, Prishtinë, Kosovë"),
        telefoni: "+383 48 414 415",
        oraTabela: "06:00 - 23:00, every day",
        cmimiTabela: "5 $ / day",
        orari: [
            { dita: "every day", ora: "06:00 - 23:00" }
        ],
        cmimet: [
            { plani: "daily - fitnes only", cmimi: "5 $" },
            { plani: "daily - fitnes + spa", cmimi: "15 $" },
            { plani: "1 year - women", cmimi: "349 $" },
            { plani: "1 year - men", cmimi: "449 $" },
            { plani: "Monthly and other memberships", cmimi: NUK_ESHTE }
        ]
    }
];