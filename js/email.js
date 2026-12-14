 
/*
 * Toteutuksessa hyödynnetty ChatGPT:tä ohjelmoinnin tukena
 * sekä MDN Web Docs -dokumentaatiota JavaScriptin,
 * HTML:n ja CSS:n toimintojen selvittämisessä.
 */

// Ensimmäisen sähköpostikäynnin viestit
const workmailEmailsFirst = [
    {
        id: "it-tuki",
        sender: "IT-tuki",
        email: "IT-tuki@yritys.fi",
        subject: "Virus havaittu järjestelmässä, ei aiheuta välitöntä vaaraa.",
        preview: "Olemme havainneet viruksen järjestelmässämme...",


        body: `
    <p>Hei!</p>

    <p>
        Olemme havainneet viruksen järjestelmässämme,
        joka luo pop-up ikkunan työpöydälle, missä
        käskee käyttäjän vaihtaa salasanan.
        Ilmoitathan meille alla olevasta painikkeesta,
        jos koneeseesi on tällainen ikkuna tullut.
    </p>

    <p>
        <strong>
            ÄLÄ VAIHDA SALASANAASI IKKUNASSA NÄKYVÄÄN!
        </strong>
    </p>

    <button type="button" class="workmail-report-button">
        ILMOITA
    </button>
`


    },
    {
        id: "keijo",
        sender: "Keijo Kaveri",
        email: "keijo.kaveri@yritys.fi",
        subject: "Isompi parempi ja paksumpi 🥒",
        preview: "Tiesitkö, että voit kasvattaa kurkkusi isommaksi...",
        body: `
            <p>
                Tiesitkö, että voit kasvattaa kurkkusi
                isommaksi kotipuutarhassa luontaisilla
                lannoitteilla, kuten kanankakalla.
                Suosittelen koittamaan.
            </p>
        `
    },
    {
        id: "roskaposti",
        sender: "fhjkdskj3l@scam.com",
        email: "fhjkdskj3l@scam.com",
        subject: "You won 1000,000$!!!!",
        preview: "You won 1000,000$. We just need your bank information...",
        body: `
            <p>You won 1000,000$.</p>

            <p>
                We just need you bank information.
                Please go to winner.com and insert
                your bank information.
            </p>
        `
    },
    {
        id: "pomo",
        sender: "Esihenkilö",
        email: "pomo@yritys.fi",
        subject: "Palaveri 21.12. klo 10",
        preview: "Tiimipalaveri Groupsissa 21.12. klo 10...",
        body: `
            <p>
                Tiimipalaveri Groupsissa 21.12. klo 10.
                Muista lisätä tämä kalenteriisi.
            </p>
        `
    }
];


/* Toisen käynnin sähköpostit */

const workmailEmailsSecond = [
    {
        id: "huoltomies",
        sender: "Huoltoyhtiö",
        email: "röiukko@huoltoyhtiö.fi",
        subject: "Huoltokysely",
        preview: "Olemme tulossa tekemään huoltotöitä...",
        body: `
            <p>Hei!</p>

            <p>
                Olemme tulossa tekemään huoltotöitä
                työpaikallenne ja tarvitsisimme tiedon,
                milloin työpaikka olisi täysin tyhjä
                ja mihin kellon aikaan varashälyttimet
                menevät päälle?
            </p>
        `
    },
    {
        id: "hr",
        sender: "HR",
        email: "HR@yritys1.fi",
        subject: "Työtyytyväisyys kysely",
        preview: "Neljännesvuosittainen työtyytyväisyyskysely...",
        body: `
            <p>
                Neljännesvuosittainen työtyytyväisyyskysely
                on taas, vastaathan tähän:
            </p>

            <button type="button" class="workmail-survey-link">
                https://tyytyvaisyyskysely.yritys.fi/yritys1tyotyytyvaisyys
            </button>
        `
    }
];


/* WORKMAILIN KÄYNNIN VALINTA */

// Oletuksena ensimmäinen sähköpostikäynti
let workmailVisit = 1;

// Palautetaan oikean käynnin sähköpostit
function getWorkMailEmails() {
    return workmailVisit === 2
        ? workmailEmailsSecond
        : workmailEmailsFirst;
}



function getWorkMailSentEmails() {
    if (workmailVisit !== 2) return [];

    const selections = getWorkMailSelections();
    const sentEmails = [];

    // Huoltoyhtiön viesti välitetään esihenkilölle ja IT-tuelle
    if (selections.huoltomies?.choiceIndex === 0) {
        sentEmails.push({
            id: "huoltomies-forwarded",
            sender: "Minä",
            email: "",
            avatarId: "pomo",
            subject: "VL: Huoltokysely",
            preview: "Tämmöinen viesti tullut sähköpostiin, teille tiedoksi.",
            body: `
                <p><strong>Vastaanottaja:</strong> IT-tuki@yritys.fi</p>
                <p><strong>Kopio:</strong> pomo@yritys.fi</p>
                <p>Tämmöinen viesti tullut sähköpostiin, teille tiedoksi.</p>
                <hr>
                <p><strong>Huoltokysely</strong></p>
                ${workmailEmailsSecond[0].body}
            `
        });
    }

    // HR:n epäilyttävä viesti välitetään IT-tuelle
    if (selections.hr?.choiceIndex === 2) {
        sentEmails.push({
            id: "hr-forwarded",
            sender: "Minä",
            email: "",
            avatarId: "pomo",
            subject: "VL: Työtyytyväisyys kysely",
            preview: "Välitetty IT-tuelle tarkistettavaksi.",
            body: `
                <p><strong>Vastaanottaja:</strong> IT-tuki@yritys.fi</p>
                <p>Välitetty IT-tuelle tarkistettavaksi.</p>
                <hr>
                <p><strong>Välitetty viesti: Työtyytyväisyys kysely</strong></p>
                ${workmailEmailsSecond[1].body}
            `
        });
    }

    return sentEmails;
}


function getWorkMailFolderEmails(folderName) {
    if (folderName === "sent") {
        return getWorkMailSentEmails();
    }

    if (folderName !== "inbox" && folderName !== "trash") {
        return [];
    }

    return getWorkMailEmails().filter(email => {
        const deleted = email.id === "hr" && isWorkMailHrDeleted();

        return folderName === "trash" ? deleted : !deleted;
    });
}



// Sähköpostikansioiden nimet
const workmailFolders = {
    inbox: "Saapuneet",
    sent: "Lähetetyt",
    drafts: "Luonnokset",
    trash: "Roskakori"
};

// Vastausvaihtoehdot perustuvat Tuiren tarinaan ja valintadokumenttiin.
// Valintojen järjestys on kiinteä, jotta loppuraportti voi hyödyntää niitä.
const workmailChoices = {
    keijo: [
        "Ilmoita viestistä",
        "Älä ilmoita viestistä"
    ],
    roskaposti: [
        "Ilmoita viestistä",
        "Älä ilmoita viestistä"
    ],
    pomo: [
        "Lisää kalenteriin",
        "Älä lisää kalenteriin"
    ],
    huoltomies: [
        "Lähetä viesti eteenpäin esihenkilölle ja IT-tuelle: Tämmöinen viesti tullut sähköpostiin, teille tiedoksi.",
        "Valitettavasti vastaanottaja oli väärä, lähetätkö kysymyksen esihenkilölle pomo@yritys.fi?",
        "Toimisto tyhjenee klo 17 ja hälyttimet menevät päälle klo 18."
    ],
    hr: [
        "Hei HR, teillä taitaa olla väärä linkki tässä, tuo ilmoittaa suojaamattomasta yhteydestä.",
        "Poista viesti",
        "Lähetä viesti eteenpäin IT-tuelle"
    ]
};

// WorkMailin vastausvaihtoehtojen pisteet
// Vaihtoehdot samassa järjestyksessä kuin workmailChoices
const workmailAnswerPoints = {
    keijo: [0, 2],
    roskaposti: [2, 0],
    pomo: [2, 0],
    huoltomies: [2, 1, 0],
    hr: [1, 1, 2]
};

// Raportissa käytettävät kysymystunnisteet
const workmailQuestionIds = {
    keijo: "emailq1",
    roskaposti: "emailq2",
    pomo: "emailq3",
    huoltomies: "emailq4",
    hr: "emailq5"
};

// Tällä hetkellä näkyvä sähköposti ja avatut vastausvaihtoehdot.
let workmailCurrentEmailId = null;
let workmailChoicesVisible = false;

// Tallennetaan nimenomaan tehdyt valinnat, ei vain avattuja sähköposteja.
// Esim. workmail-choices-1 / workmail-choices-2.
function getWorkMailSelections() {
    try {
        const stored = JSON.parse(localStorage.getItem(`workmail-choices-${workmailVisit}`) || "{}");
        return stored && typeof stored === "object" && !Array.isArray(stored) ? stored : {};
    } catch {
        return {};
    }
}

function isWorkMailHrDeleted() {
    if (workmailVisit !== 2) return false;

    const hrSelection = getWorkMailSelections().hr;
    return hrSelection?.choiceText === "Poista viesti";
}


function saveWorkMailSelection(emailId, choiceIndex, choiceText) {
    const selections = getWorkMailSelections();
    if (Object.hasOwn(selections, emailId)) return false;

    // Tallennetaan WorkMailin oma vastaus kuten ennenkin
    selections[emailId] = { choiceIndex, choiceText };
    localStorage.setItem(`workmail-choices-${workmailVisit}`, JSON.stringify(selections));

    // Tallennetaan pisteet yhteiseen järjestelmään
    const questionId = workmailQuestionIds[emailId];
    const points = workmailAnswerPoints[emailId]?.[choiceIndex];

    if (questionId && points !== undefined) {
        window.savePoints(questionId, points, choiceText);
    }

    updateWorkMailBadges();
    showWorkMailNapsIfReady();
    return true;
}

// Ilmoituspallot näyttävät KÄSITTELEMÄTTÖMÄT tehtävät.
// Pelkkä viestin avaaminen ei poista ilmoitusta.
function updateWorkMailBadges() {
    const selections = getWorkMailSelections();
    const remaining = getWorkMailEmails()
        .filter(email => !Object.hasOwn(selections, email.id)).length;

    const folderBadge = document.querySelector(".workmail-unread-count");
    if (folderBadge) {
        folderBadge.textContent = String(remaining);
        folderBadge.hidden = remaining === 0;
        folderBadge.setAttribute("aria-label", `${remaining} käsittelemätöntä viestiä`);
    }

    document.querySelectorAll(".workmail-email-item").forEach(button => {
        const isPending = !Object.hasOwn(selections, button.dataset.emailId);
        const oldBadge = button.querySelector(".workmail-email-badge");
        if (oldBadge) oldBadge.remove();


        if (
            isPending &&
            button.dataset.emailId !== "huoltomies-forwarded" &&
            button.dataset.emailId !== "hr-forwarded"
        ) {
            const badge = document.createElement("span");
            badge.className = "workmail-email-badge";
            badge.textContent = "1";
            badge.setAttribute("aria-label", "Käsittelemätön viesti");
            button.appendChild(badge);
        }
    });
}

function getWorkMailWarningSeen() {
    return localStorage.getItem("workmail-hr-warning-2") === "true";
}

/* ========================================
   WORKMAILIN KÄYNNISTYS
   ======================================== */
function initWorkMail() {
    const workmail = document.querySelector(".workmail");
    const emailList = document.getElementById("workmail-email-list");
    const messageContent = document.getElementById("workmail-message-content");
    if (!workmail || !emailList || !messageContent) return;

    const params = new URLSearchParams(window.location.search);
    workmailVisit = workmail.dataset.visit === "2" || params.get("visit") === "2" ? 2 : 1;
    workmail.classList.remove("is-reading", "is-menu-open");
    openWorkMailFolder("inbox");

    openWorkMailFolder("inbox");
    showWorkMailNapsIfReady();

    // Yksi tapahtumankäsittelijä viestilistalle.
    emailList.addEventListener("click", event => {
        const button = event.target.closest(".workmail-email-item");
        if (button) openWorkMailEmail(button.dataset.emailId);
    });

    // Yksi tapahtumankäsittelijä kaikkiin sähköpostin toimintoihin.
    messageContent.addEventListener("click", event => {
        if (event.target.closest(".workmail-back")) {
            workmail.classList.remove("is-reading");
            return;
        }


        if (event.target.closest(".workmail-report-button")) {
            if (workmailCurrentEmailId === "it-tuki") {

                // Tallennetaan ilmoitus loppuanalyysiä varten
                saveWorkMailSelection(
                    "it-tuki",
                    0,
                    "Ilmoita IT-tuelle viruksesta"
                );

                messageContent.innerHTML = `
    <div class="workmail-placeholder" role="status">
        <h2>Kiitos ilmoituksesta ! </h2>
    </div>
`;
            }
            return;
        }


        if (event.target.closest(".workmail-survey-link")) {
            // Linkki ei avaa oikeaa verkkosivustoa.
            if (workmailVisit === 2 && workmailCurrentEmailId === "hr") {
                localStorage.setItem("workmail-hr-warning-2", "true");
                showWorkMailSurveyWarning();
            }
            return;
        }


        if (event.target.closest(".workmail-warning-back")) {
            // Näytetään HR:n vaihtoehdot heti varoituksesta palatessa
            workmailChoicesVisible = true;
            openWorkMailEmail("hr", false);
            return;
        }


        if (event.target.closest(".workmail-answer-trigger")) {
            workmailChoicesVisible = true;
            openWorkMailEmail(workmailCurrentEmailId, false);
            return;
        }


        const choiceButton = event.target.closest(
            ".workmail-choice-button[data-choice-index]"
        );

        if (choiceButton && workmailCurrentEmailId) {
            const emailId = workmailCurrentEmailId;
            const options = workmailChoices[emailId];
            const index = Number(choiceButton.dataset.choiceIndex);

            if (
                options &&
                Number.isInteger(index) &&
                options[index] !== undefined
            ) {
                const saved = saveWorkMailSelection(
                    emailId,
                    index,
                    options[index]
                );

                if (!saved) return;


                // HR: Poista viesti
                if (workmailVisit === 2 && emailId === "hr" && index === 1) {
                    openWorkMailFolder("inbox");
                    return;
                }


                // Muut valinnat: alkuperäinen viesti jää näkyviin.
                // Vastauspainikkeet poistuvat.
                workmailChoicesVisible = false;
                openWorkMailEmail(emailId, false);
            }

            return;
        }

    });

    const menuButton = workmail.querySelector(".workmail-menu-toggle");
    if (menuButton) {
        menuButton.addEventListener("click", () => {
            const isOpen = workmail.classList.toggle("is-menu-open");
            menuButton.setAttribute("aria-expanded", String(isOpen));
            menuButton.setAttribute("aria-label", isOpen ? "Sulje sähköpostikansiot" : "Avaa sähköpostikansiot");
        });
    }

    const folderButtons = workmail.querySelectorAll(".workmail-folders button[data-folder]");
    folderButtons.forEach(button => {
        button.addEventListener("click", () => openWorkMailFolder(button.dataset.folder));
    });
}

/* ========================================
   KANSIOIDEN VAIHTAMINEN
   ======================================== */
function openWorkMailFolder(folderName) {
    const workmail = document.querySelector(".workmail");
    const emailList = document.getElementById("workmail-email-list");
    const messageContent = document.getElementById("workmail-message-content");
    const folderTitle = document.getElementById("workmail-folder-title");
    if (!workmail || !emailList || !messageContent || !folderTitle || !workmailFolders[folderName]) return;

    folderTitle.textContent = workmailFolders[folderName];
    workmail.querySelectorAll(".workmail-folders button[data-folder]").forEach(button => {
        button.classList.toggle("active", button.dataset.folder === folderName);
    });

    workmail.classList.remove("is-menu-open", "is-reading");
    const menuButton = workmail.querySelector(".workmail-menu-toggle");
    if (menuButton) {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Avaa sähköpostikansiot");
    }


    if (folderName === "inbox" || folderName === "trash" || folderName === "sent") {
        renderWorkMailEmails(folderName);


        const visibleEmails = getWorkMailFolderEmails(folderName);


        if (visibleEmails.length > 0) {
            openWorkMailEmail(visibleEmails[0].id, false);
        } else {
            workmailCurrentEmailId = null;
            messageContent.innerHTML = `
            <p class="workmail-placeholder">
                Kansio on tyhjä.
            </p>
        `;
        }
    } else {
        emailList.innerHTML = `
        <div class="workmail-empty-folder">
            <span class="material-symbols-rounded"
                  aria-hidden="true">folder_open</span>
            <p>${workmailFolders[folderName]}-kansio on tyhjä.</p>
        </div>
    `;

        messageContent.innerHTML = `
        <p class="workmail-placeholder">
            Tässä kansiossa ei ole viestejä.
        </p>
    `;

        workmailCurrentEmailId = null;
    }

}

/* ========================================
   VIESTILISTA
   ======================================== */

function renderWorkMailEmails(folderName = "inbox") {
    const emailList = document.getElementById("workmail-email-list");
    if (!emailList) return;

    emailList.innerHTML = "";

    const emails = getWorkMailFolderEmails(folderName);

    if (emails.length === 0) {
        emailList.innerHTML = `
            <div class="workmail-empty-folder">
                <span class="material-symbols-rounded"
                      aria-hidden="true">folder_open</span>
                <p>Kansio on tyhjä.</p>
            </div>
        `;
    }

    emails.forEach(email => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "workmail-email-item";
        button.dataset.emailId = email.id;

        button.innerHTML = `
            <span class="workmail-avatar workmail-avatar-${email.avatarId || email.id}"
                  aria-hidden="true"></span>
            <span class="workmail-email-details">
                <span class="workmail-email-sender">${email.sender}</span>
                <span class="workmail-email-subject">${email.subject}</span>
                <span class="workmail-email-preview">${email.preview}</span>
            </span>
        `;

        emailList.appendChild(button);
    });

    updateWorkMailBadges();
}


/* ========================================
   VIESTIN SISÄLTÖ JA VASTAAMINEN
   ======================================== */

function getWorkMailActionHtml(emailId) {
    const chosen = getWorkMailSelections()[emailId];



    if (chosen) {
        // HR:n ensimmäinen vaihtoehto: suora vastaus HR:lle.
        const hrReply = emailId === "hr" && chosen.choiceIndex === 0;

        // Huoltoyhtiön toinen ja kolmas vaihtoehto:
        // suora vastaus alkuperäiselle lähettäjälle.
        const maintenanceReply =
            emailId === "huoltomies" &&
            (chosen.choiceIndex === 1 || chosen.choiceIndex === 2);


        if (hrReply || maintenanceReply) {
            return `
        <div class="workmail-sent-reply">
            <p>${chosen.choiceText}</p>
        </div>
    `;
        }


        // Edelleenlähetyksissä ja poistoissa ei näytetä
        // vastausta alkuperäisen sähköpostin alla.
        return "";
    }


    if (emailId === "huoltomies-forwarded" || emailId === "hr-forwarded") {
        return "";
    }

    // IT-tuen ILMOITA-painike on jo viestin sisällössä.
    if (emailId === "it-tuki") {
        return "";
    }

    // HR:n vastausvaihtoehdot näytetään vasta varoituksen jälkeen.
    if (emailId === "hr" && !getWorkMailWarningSeen()) {
        return "";
    }

    // Näytetään aluksi viestin käsittelypainike.
    if (!workmailChoicesVisible) {
        return `
            <button type="button" class="workmail-answer-trigger">
                Vastaa viestiin
            </button>
        `;
    }

    // Näytetään Tuiren määrittelemät vastausvaihtoehdot.
    const options = workmailChoices[emailId] || [];

    return `
        <div class="workmail-choices" aria-label="Vastausvaihtoehdot">
            ${options.map((option, index) => `
                <button
                    type="button"
                    class="workmail-choice-button"
                    data-choice-index="${index}">
                    ${option}
                </button>
            `).join("")}
        </div>
    `;
}


function openWorkMailEmail(emailId, showMessage = true) {
    const email = [
        ...getWorkMailEmails(),
        ...getWorkMailSentEmails()
    ].find(item => item.id === emailId);

    const workmail = document.querySelector(".workmail");
    const messageContent = document.getElementById("workmail-message-content");

    if (!email || !workmail || !messageContent) return;

    // Haetaan pelaajan aikaisempi valinta
    const selected = getWorkMailSelections()[emailId];

    // Aiemman viestin avatut vaihtoehdot suljetaan vain viestiä vaihdettaessa.
    if (workmailCurrentEmailId !== emailId) workmailChoicesVisible = false;
    workmailCurrentEmailId = emailId;
    if (showMessage) workmail.classList.add("is-reading");

    workmail.querySelectorAll(".workmail-email-item").forEach(button => {
        const active = button.dataset.emailId === emailId;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
    });

    // Jos IT-tuelle on jo ilmoitettu, näytetään kiitosnäkymä
    if (emailId === "it-tuki" && selected) {
        messageContent.innerHTML = `
        <div class="workmail-placeholder" role="status">
            <h2>Kiitos ilmoituksesta ! </h2>
        </div>
    `;
        return;
    }
    // Näytetään sähköpostin alkuperäinen sisältö
    const body = email.body;


    messageContent.innerHTML = `
    <button type="button" class="workmail-back">
        ← Saapuneet
    </button>

    <header class="workmail-message-header">
        <h2>${email.subject}</h2>
    </header>

    <div class="workmail-message-sender-row">
        <span
            class="workmail-avatar workmail-avatar-${email.avatarId || email.id}"
            aria-hidden="true">
        </span>

        <div class="workmail-sender-info">
            <strong>${email.sender}</strong>
            ${email.email ? `<span>${email.email}</span>` : ""}
        </div>
    </div>

    <div class="workmail-message-body">
        ${body}
        ${getWorkMailActionHtml(emailId)}
    </div>
`;
}

function showWorkMailSurveyWarning() {
    const messageContent = document.getElementById("workmail-message-content");
    if (!messageContent) return;
    messageContent.innerHTML = `
        <div class="workmail-warning" role="alert">
            <span class="material-symbols-rounded" aria-hidden="true">gpp_bad</span>
            <h2>Pääsy estetty</h2>
            <p>Olet menossa suojaamattomalle sivustolle. Pääsy estetty.</p>
            <button type="button" class="workmail-warning-back">Palaa takaisin sähköpostiin</button>
        </div>`;
}


function returnToDesktop() {
    const selections = getWorkMailSelections();

    if (selections.huoltomies && selections.hr) {
        window.location.href = "../desktop/desktop6.html";
    } else {
        window.location.href = "../desktop/desktop5.html";
    }
}


function showWorkMailNapsIfReady() {
    // Valitaan nykyisen sähköpostikäynnin viestit
    const emails = workmailVisit === 1
        ? workmailEmailsFirst
        : workmailEmailsSecond;

    // Molemmat käynnit muistavat kuittauksen erikseen
    const seenKey = `workmail-naps-seen-${workmailVisit}`;

    if (localStorage.getItem(seenKey) === "true") return;

    // Näytetään ilmoitus vasta, kun kaikki valinnat on tehty
    const selections = getWorkMailSelections();
    const allCompleted = emails.every(
        email => Object.hasOwn(selections, email.id)
    );

    if (!allCompleted) return;

    const workmail = document.querySelector(".workmail");
    if (!workmail || workmail.querySelector(".workmail-naps-overlay")) return;

    const overlay = document.createElement("div");
    overlay.className = "workmail-naps-overlay";

    // Ilmoituksen teksti riippuu käynnistä
    const message = workmailVisit === 1
        ? "Sähköposti on nyt käyty läpi, käythän katsomassa, mitä sinulle on tullut Groupsiin!"
        : "Sähköpostit on nyt käyty läpi! Voit palata työpöydälle jatkamaan työpäivää.";

    overlay.innerHTML = `
        <div class="workmail-naps-dialog"
             role="dialog"
             aria-modal="true"
             aria-label="Napsiksen ilmoitus">

            <img
                src="../../assets/images/napsis.png"
                alt="Napsis"
                class="workmail-naps-avatar"
            >

            <div class="workmail-naps-message">
                <span class="workmail-naps-name">Napsis</span>

                <p class="workmail-naps-bubble">
                    ${message}
                </p>

                <button type="button" class="workmail-naps-close">
                    Selvä!
                </button>
            </div>
        </div>
    `;

    workmail.appendChild(overlay);

    const closeButton = overlay.querySelector(".workmail-naps-close");
    closeButton.focus();

    closeButton.addEventListener("click", () => {
        localStorage.setItem(seenKey, "true");
        overlay.remove();
    });
}
