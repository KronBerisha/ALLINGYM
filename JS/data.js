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
        ],
    


shenimCmimesh: "Day-pass prices are from energym-ks.com; the yearly prices were provided directly.Monthly plans are not listed online.",
sherbimet : [
    "squat racks and olympic benches",
    "olympic plates and bars",
    "free-weights area",
    "fitness-only or fitness + spa access",
    "qulified trainers"
],

burimet: [
    {emri: "energym-ks.com", url: "https://energym-ks.com/"},
    {emri: "facbook page", url: "https://www.facebook.com/p/Energym-100090874547604"}
]
    },

    {
        id:"flexgym",         
        emri:"flexgym",
        lloji:"big hall & machines",
        slogani: "endless space",
        pershkrimi: "flex gym is a wide hall with a mezzanine level and dozens of plate-loaded machines",
        foto: "images/flexgym.jpg",
        pozicioni: "50% 60%",
        vendi: "Rr.Bedri berisha Prishtine",
        harta: lidhjaHartes("Flex gym, Rr.Bedri berisha Prishtine, Kosovo"),
        telefoni: "+38346777333",
        oraTabela: "06:00 - 00:00 , every day",
        cmimiTabela: "5 $ / DAY",
        orari: [
            {dita: "Monday - Saturday", ora: "06:00 - 23:00"},
            {dita: "Sunday", ora:"09:00 - 23:00"}
        ],
        cmimet: [
            {plani: "flex visitor - 1 day", cmimi: "10 $"},
            {plani: "flex visitor - 1 week", cmimi: "20 $"},
            {plani: "flex visitor - 2 weeks", cmimi: "30 $"},
            {plani: "flex visitor - 1 month", cmimi: "40 $"},
            {plani: "flex visitor - 3 months", cmimi: "100 $"},
            {plani: "flex visitor - 6 months", cmimi: "190 $"},
            {plani: "flex visitor - 1 year", cmimi: "350 $"},
        ],

        shenimCmimesh: "from the price lis t pinnde on the gym's instagrami (@flexgymks).",
            sherbimet: [
                "plate-loaded machines for every muscle",
                "plenty of benches and racks",  
                "two-level hall",
                "two clubs: rruga c and veternik",
                "members app for subscriptions and class boooking"
            ],
            burimet: [
                {emri: "flexgym-ks.com", url: "https://flexgym-ks.com/"},
                {emri: "instagrami @flexgymks", url: "https://www.instagram.com/flexgymks/"},
                {emri: "facebook page", url: "https://www.facebook.com/flexgymks/"},
                {emri: "flex gym app (app store)", url:"https://apps.apple.com/us/app/-/id6736403843"}
            ]
    },

    {
        id:"letsgo",
        emri:"letsgo gym",
        lloji:"cardio & machines",
        slogani:"ready? let's go.",
        pershkrimi: "letsgo gym combines life fitness machines with a long sprint track and plenty of treadmills",
        foto:"images/letsgo.jpg",
        pozicioni: "50% 55%",
        vendi: " te qafa, prishtin",
        adresa: "te qafa, prishtine 10000, Kosovo",
        harta:lidhjaHartes("lets'go gym ulpiana, prishtine, kosovo"),
        telefoni: "+383 45 561 776",
        oraTabela: "06:00 - 00:00, every day",
        cmimiTabela: "5 $ / day",
        orari: [
            {dita: "te qafa club,everyday", ora: "06:00 - 00:00"},
            {dita: "Other club,everyday", ora: "06:00 - 00:00"}
        ],
        
        cmimet: [
            {plani: "daily (women or men)", cmimi: "5$"},
            {plani: "monthly - women (1month + 1 free)", cmimi: "30$"},
            {plani: "monthly - men (1month + 1 free)", cmimi: "40$"},
            {plani:"special offer,1 month", cmimi:"20$"},
            {plani: "monthly - women (2month + 2 free)", cmimi: "50$"},
            {plani: "monthly - men (2month + 2 free)", cmimi: "60$"},            
            {plani: "1 year - women(black friday)", cmimi: "67 $"},
            {plani: "1 year - men(black friday)", cmimi: "69 $"},
            {plani: "1 year - 2 people(black friday)", cmimi:"129 $"},
            {plani: "1 year - 3 people(black friday)", cmimi:"179 $"},
        ],
        shenimCmimesh: "frome letsgogym-ks.com/pakot and the gyms's instagrami(@letsgogym.ks).",
        sherbimet:[
            "treadmills with screens",
            "life fitness machines",
            "sprint track with metre markings",
            "kangoo jumps classes",
            "five clubs: four in prishtin and one in prizren",
        ],
        burimet: [
            {emri:"letsgogym-ks.com (locations)", url:"https://letsgogym-ks.com/letsgogym/"},
            {emri:"letsgogym-ks.com (prices)", url:"https://letsgogym-ks.com/pakot"},
            {emri:"instagram @letsgogym.ks (offers)", url:"https://www.instagram.com/letsgogym.ks/"},
        ]
    },
    
  {
        id:"sevengym",         
        emri:"sevenGym",
        lloji:"fitness & community ",
        slogani: "Seven days, one cummunity",
        pershkrimi: "sevengtm has the bright, energetic atmosphere with a fulll dumbbell rack, benches and large mirrors",
        foto: "images/sevengym.jpg",
        pozicioni: "50% 40%",
        vendi: "Rr.ferid curri, Prishtine",
        harta: lidhjaHartes("Rr.ferid curri, Prishtine, Kosovo"),
        telefoni: "+38349235623",
        oraTabela: "06:00 - 22:30 (sat-sun from 08:00)",
        cmimiTabela: "10 $ / day",
        orari: [
            {dita: "Monday - friday", ora: "06:00 - 22:30"},
            {dita: "saturday-Sunday", ora:"08:00 - 22:30"}
        ],
        cmimet: [
            {plani: "Gym visitor - 1 day", cmimi: "10 $"},
            {plani: "Gym visitor - 2 weeks", cmimi: "30 $"},
            {plani: "Gym visitor - 1 month", cmimi: "50 $"},
            {plani: "Gym visitor - 3 months", cmimi: "135 $"},
            {plani: "Gym visitor - 6 months", cmimi: "250 $"},
            {plani: "Gym visitor - 1 year", cmimi: "480 $"},
            {plani: "ice bath & sauna - 1 day", cmimi: "15 $"},
            {plani: "ice bath & sauna - 1 month", cmimi: "30 $"},
            {plani: "ice bath & sauna - 3 months", cmimi: "75 $"},
            {plani: "ice bath & sauna - 6 months", cmimi: "130 $"},
            {plani: "ice bath & sauna - 1 year", cmimi: "220 $"},
            {plani: "black friday: gym + sauna, 6 months", cmimi: "187.5 $(instead if 380$)"}
        
        ],
             shenimCmimesh: "from the price lis t pinnde on the gym's instagrami (@sevengymks).",
            sherbimet: [
                "full dumbbell rack",
                "adjustable benches",
                "large mirrors",
                "showers",
                "ice bath and sauna"
            ],
            burimet: [
    
                {emri: "instagrami @sevengymks", url: "https://www.instagram.com/sevengymks/"},
                {emri: "facebook page", url: "https://www.facebook.com/sevengymks/"},
                {emri: "daypassgyms.com", url:"https://www.daypassgyms.com/gym/seven-gym-158095"}
            ]
        },
        {
        id:"powerpilates",
        emri:"powerpilates gym ks ",
        lloji:"pilates & reformer",
        slogani:"move with control, breath with focus",
        pershkrimi: "A bright, calm studio with warm wooden floors, larg mirrors and a full row of pilates reformers.",
        foto:"images/powerpilates.jpg",
        pozicioni: "50% 60%",
        vendi: "Prishtin (also prizrne)",
        adresa: "Prishtine, Kosovo",
        harta:"https://maps.app.goo.gl/hLB7L1wKkLi1JLeL8",
        telefoni: "+383 49 966 888",
        oraTabela: "ask the studio",
        cmimiTabela: "70 $ (x2 ne jav)",
        orari: [
            {dita: "opening hours", ora: NUK_ESHTE }
        ],
        cmimet: [
            {plani: "2 times a week", cmimi: "70 $"},
            {plani: "3 times a week", cmimi: "90 $"},
        ],
        shenimCmimesh: "these packag prices were provided directly to us ",
        sherbimet : [
            "pilates reformer",
            "large mirrors",
            "wooden floor",
            "studios in prishtine and prizren",
        
        ],
        burimet: [
            {emri: "instagram @powerpilatesks", url: "https://www.instagram.com/powerpilatesks/"}
        ]

        },
        {
         id:"crossfit",
        emri:"crossfit prishtina  ",
        lloji:"crossfit & functional",
        slogani:"raw space. real work",
        pershkrimi: "a raw, concrete-style box for functional training.",
        foto:"images/crossfit.jpg",
        pozicioni: "50% 20%",
        vendi: "Prishtin",
        adresa: "Bashkim Fehmiu, Prishtin , Kosovo",
        harta:lidhjaHartes("CrossFit Prishtina,Bashkim Fehmiu,Prishtin , Kosovo"),
        telefoni: "+38349 705 001 ",
        oraTabela: "ask the gym",
        cmimiTabela: "40 $ unimited",
        orari: [
            {dita: "class times", ora:"Not publisheed online "  },
        ],
        cmimet: [
            {plani: "unlimited", cmimi: "40 $"},
            {plani: " 10 sessions", cmimi: "30 $"},
        ],
        shenimCmimesh: "Prices were reported from crossfitprishtina.com in march 2026",
        sherbimet : [
            "Group crossfit classes with coaches",
            "plyo boxes and medicine balls",
            "open florr for functional traning ",
            "unlimited and 10-session options",
        
        ],
        burimet: [
            {emri: "crosfit.com gym listing", url: "https://www.crossfit.com/gym/20465/crossfit-prishtina"},
            {emri: "price report ", url: "https://subger.com/hu/service/crossfit-prishtina"}
        ]
    },

        {
        id:"jjkick",
        emri:"jjkick Boxing ",
        lloji:"Kick boxing",
        slogani:"Hit hard. Train HARDER",
        pershkrimi: "a raw, dark training space built around havey begs.",
        foto:"images/jjkick.jpg",
        pozicioni: "50% 50%",
        vendi: "te santea",
        adresa: "te santea , near shooters ,Prishtine, Kosovo",
        harta:lidhjaHartes("JJ Kick boxing club, Ilaz kodra 180, Prishtin,Kosovo"),
        telefoni: "+383 44 49 74 49",
        oraTabela: "classes from 09:00 to 22:30",
        cmimiTabela: "30 $ month",
        orari: [
            {dita: "Mon - Wed - Fri", ora:"09:00 - 10:00, 16:00 - 17:00 (kids), 17:30 - 18:30 (women only), 19:00 - 22:30"  },
            {dita: "Tue - Thu - Sat", ora: " 20:00 - 21:00"},
            {dita: "private classes", ora: "by arrangment"}
        ],
        cmimet: [
            {plani: "group tranining, 3x a week (monthly)", cmimi: "30 $"},
            {plani: "privat traning ", cmimi: "200 $"},
        ],
        shenimCmimesh: "for the clubs own website ",
        sherbimet : [
            "group kickboxing classes",
            "kids group and women-only group",
            "privat training ",
            "heavy bags",
        
        ],
        burimet: [
            {emri: "jjkickbox.github.io (club site)", url: "https://jjkickbox.githubb.io/h/"},
            {emri: "facebook page", url: "https://www.facebook.com//jjkickbox/"}
        ]
    }
];