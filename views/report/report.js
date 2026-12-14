const analyysiPainike = document.getElementById("analyysi");
const uudelleenPainike = document.getElementById("uudelleen");
const lopetaPainike = document.getElementById("lopeta");
const kokonaispisteet = document.getElementById("kokonaispisteet");
const pistepalaute = document.getElementById("pistepalaute");
const raporttiVastaukset = document.getElementById("raportti-vastaukset");

const vastausosiot = {
    workmail: ["emailq1", "emailq2", "emailq3", "emailq4", "emailq5"],
    groups: ["groupsq1", "groupsq2"],
    desktop: ["desktop5"],
    "ai-chatbot": ["starchatq1", "starchatq2"],
    phone: ["phoneq1"]
};

const vastausNimet = {
    emailq1: "Sähköposti: Työkaverin viesti",
    emailq2: "Sähköposti: Roskaposti",
    emailq3: "Sähköposti: Esihenkilön viesti",
    emailq4: "Sähköposti: Huijausviesti",
    emailq5: "Sähköposti: HR:n nimissä tehty huijausviesti",
    groupsq1: "Oma tiimi",
    groupsq2: "Esihenkilö",
    desktop5: "Työpöytä",
    starchatq1: "Projektin tiedot",
    starchatq2: "Salasanaa koskeva pyyntö",
    phoneq1: "Puhelin"
};

const vastauspainikkeet = document.querySelectorAll(".näkymä-painike");
let aktiivinenOsio = null;
let vastausselitykset = {};

function lueVastaukset() {
    try {
        const vastaukset = JSON.parse(localStorage.getItem("answertext") || "{}");
        return vastaukset && typeof vastaukset === "object" && !Array.isArray(vastaukset)
            ? vastaukset
            : {};
    } catch (error) {
        console.error("Tallennettuja vastauksia ei voitu lukea.", error);
        return {};
    }
}

function naytaOsionVastaukset(osio, selitykset) {
    const vastaukset = lueVastaukset();
    const kysymykset = vastausosiot[osio] || [];
    const osionVastaukset = kysymykset.filter(kysymys => vastaukset[kysymys]?.answer);

    raporttiVastaukset.replaceChildren();

    if (osionVastaukset.length === 0) {
        raporttiVastaukset.textContent = "Tallennettuja vastauksia ei löytynyt.";
        return;
    }

    osionVastaukset.forEach(kysymys => {
        const vastaus = vastaukset[kysymys];
        const rivi = document.createElement("article");
        const otsikko = document.createElement("strong");
        const valinta = document.createElement("p");
        const selitys = document.createElement("p");

        otsikko.textContent = vastausNimet[kysymys] || kysymys;
        valinta.textContent = `Vastasit: ${vastaus.answer}`;
        selitys.textContent = selitykset[kysymys]?.[vastaus.answer]
            || "Tälle valinnalle ei löytynyt selitystä.";
        rivi.append(otsikko, valinta, selitys);
        raporttiVastaukset.appendChild(rivi);
    });
}

vastauspainikkeet.forEach(painike => {
    painike.addEventListener("click", () => {
        const osio = painike.dataset.osio;
        const avataan = aktiivinenOsio !== osio;

        vastauspainikkeet.forEach(toinenPainike => {
            toinenPainike.setAttribute("aria-expanded", String(avataan && toinenPainike === painike));
        });

        aktiivinenOsio = avataan ? osio : null;
        raporttiVastaukset.hidden = !avataan;

        if (avataan) {
            naytaOsionVastaukset(osio, vastausselitykset);
        }
    });
});

async function alustaRaportti() {
    const pisteet = Number(localStorage.getItem("points")) || 0;
    kokonaispisteet.textContent = `${pisteet}/22`;

    try {
        const response = await fetch("report-choises.json");
        if (!response.ok) {
            throw new Error(`Selitysten lataus epäonnistui: ${response.status}`);
        }

        vastausselitykset = await response.json();
        naytaPistepalaute(pisteet, vastausselitykset.pisterajat);

        if (aktiivinenOsio) {
            naytaOsionVastaukset(aktiivinenOsio, vastausselitykset);
        }
    } catch (error) {
        console.error("Raportin vastausselityksiä ei voitu ladata.", error);
        pistepalaute.textContent = "Pistepalautetta ei voitu ladata.";
        raporttiVastaukset.textContent = "Vastausten selityksiä ei voitu ladata.";
    }
}

function naytaPistepalaute(pisteet, pisterajat) {
    if (!pisterajat || typeof pisterajat !== "object" || Array.isArray(pisterajat)) {
        console.error("Raportin pisterajoja ei löytynyt.");
        pistepalaute.textContent = "Pistepalautetta ei löytynyt.";
        return;
    }

    const palaute = Object.entries(pisterajat).find(([raja]) => {
        const osat = raja.split("-").map(Number);
        return osat.length === 2
            && Number.isInteger(osat[0])
            && Number.isInteger(osat[1])
            && pisteet >= osat[0]
            && pisteet <= osat[1];
    });

    if (!palaute || typeof palaute[1] !== "string") {
        console.error(`Pisteille ${pisteet} ei löytynyt raportista palautetekstiä.`);
        pistepalaute.textContent = "Pistepalautetta ei löytynyt.";
        return;
    }

    pistepalaute.textContent = palaute[1];
}

alustaRaportti();

// // Tarkempi analyysi
// analyysiPainike.addEventListener("click", function () {

//     window.location.href = "../score-analysis/analysis.html";
// });

// Pelaa uudelleen
uudelleenPainike.addEventListener("click", function () {

    const vastaus = confirm(
        "Haluatko aloittaa KyberPäivä-pelin uudelleen?"
    );

    if (vastaus) {
        resetGame();
        window.location.href = "../login/login.html";
    }

});


// Lopeta peli
lopetaPainike.addEventListener("click", function () {

    const vastaus = confirm(
        "Haluatko varmasti lopettaa pelin?"
    );

    if (vastaus) {
        window.location.href = "../../index.html";
    }

});
