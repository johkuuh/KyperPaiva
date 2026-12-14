/*
 * Vastausvaihtoehdot perustuvat Tuiren kirjoittamaan tarinaan.
 * ChatGPT:tä on hyödynnetty ongelmatilanteiden selvittämisen tukena.
 * Apuna käytetty myös MDN Web Docsista https://developer.mozilla.org/
 */

/* ========================================
   RYHMÄT JA KESKUSTELUT
   ======================================== */

// Ryhmät-osion lista
const groupsTeams = [
    {
        id: "oma-tiimi",
        name: "Oma tiimi",
        colorClass: "groups-group-icon--team"
    },
    {
        id: "it-tuki",
        name: "IT-tuki",
        colorClass: "groups-group-icon--support"
    },
    {
        id: "palaverit",
        name: "Palaverit",
        colorClass: "groups-group-icon--meetings"
    },
    {
        id: "yleiset-tiedotteet",
        name: "Yleiset tiedotteet",
        colorClass: "groups-group-icon--announcements"
    }
];

// Keskustelut-osion lista
const groupsChats = [
    {
        id: "esihenkilo",
        name: "Esihenkilö"
    }
];

/* ========================================
   VIESTIEN SISÄLLÖT
   ======================================== */

const groupsConversations = {
    "oma-tiimi": {
        title: "Oma tiimi",
        messages: [
            {
                sender: "Anna Korhonen",
                time: "",
                avatarClass: "groups-avatar--anna",
                body: `
                    <p>
                        Hei, olemme saaneet testiin uuden sovelluksen.
                        Tästä pääsee testaamaan uutta
                        tuntikirjanpitosovellusta!
                    </p>

                    <p>
                        Kaikille on luotu omat tunnukset,
                        joiden käyttäjätunnus on oma työsähköposti
                        ja salasanan saa painamalla
                        ”Unohtuiko salasana?”
                    </p>

                    <p>
                        <button
                            type="button"
                            class="groups-story-link"
                            data-story-link="anna">
                            https://aikansakaikella.fi/index/?email=anna.kaveri@yritys.fi&token=as4RD3ckE
                        </button>
                    </p>
                `
            }
        ]
    },

    "esihenkilo": {
        title: "Esihenkilö",
        messages: [
            {
                sender: "Esihenkilö",
                time: "",
                avatarClass: "groups-avatar--supervisor",
                body: `
                    <p>
                        Heippa! Marjatta HR:stä tarvitsisi sun
                        tietoja, joten laittaisitko sun hetun,
                        osoitetiedot ja koko nimen tähän!
                        Saadaan nopeammin tämä eteenpäin.
                    </p>
                `
            }
        ]
    },

    "it-tuki": {
        title: "IT-tuki",
        messages: []
    },

    "palaverit": {
        title: "Palaverit",
        messages: []
    },

    "yleiset-tiedotteet": {
        title: "Yleiset tiedotteet",
        messages: []
    }
};


/* Tarinan vastausvaihtoehdot */
const groupsAnswerOptions = {
    "oma-tiimi": [
        "Hei Anna, tuosta sinun linkistäsi pääsee suoraan sivustolle sinun käyttäjätunnuksillasi, katsoisitko linkin kuntoon?",
        "Kiitos Anna, lähden heti testaamaan!",
        "Hei Anna, onkohan tuo linkki oikein?"
    ],
    "esihenkilo": [
        "130498-234X, Kujatie 11B1, 00100 Kaupunki ja Matti Antero Meikäläinen",
        "Voiko Marjatta laittaa minulle pyynnön turvapostilla, niin vastaan siihen?",
        "Voinko laittaa nämä suoraan HR:lle sähköpostilla?"
    ]
};

// Groupsin vastausvaihtoehtojen pisteet (A, B, C)
const groupsAnswerPoints = {
    "oma-tiimi": [2, 0, 1],
    "esihenkilo": [0, 2, 1]
};

// raportissa käytettävät kysymystunnisteet
const groupsQuestionIds = {
    "oma-tiimi": "groupsq1",
    "esihenkilo": "groupsq2"
};

// Pelaajan tallennetut vastaukset
const groupsAnswers = JSON.parse(
    localStorage.getItem("groups-answers") || "{}"
);


/* ========================================
   GROUPSIN TILA
   ======================================== */

// Oletuksena Ryhmät-osio ja Oma tiimi
let groupsActiveSection = "teams";
let groupsActiveConversation = "oma-tiimi";

/* ========================================
   GROUPSIN KÄYNNISTYS
   ======================================== */

function initGroups() {
    const groups = document.querySelector(".groups");
    const list = document.getElementById("groups-list");
    const messages = document.getElementById("groups-messages");

    if (!groups || !list || !messages) return;

    // Alustetaan näkymä
    groups.classList.remove("is-reading", "is-menu-open");

    groupsActiveSection = "teams";
    groupsActiveConversation = "oma-tiimi";

    renderGroupsList();
    openGroupsConversation("oma-tiimi", false);
    updateGroupsNotifications();

    // Vasemman navigointivalikon painikkeet
    groups.querySelectorAll(".groups-nav-button")
        .forEach(button => {
            button.addEventListener("click", () => {
                const section = button.dataset.section;

                if (section === "teams" || section === "chats") {
                    openGroupsSection(section);
                }
            });
        });

    // Keskipalstan ryhmä- ja keskustelulista
    list.addEventListener("click", event => {
        const button = event.target.closest(".groups-list-item");

        if (!button) return;

        openGroupsConversation(button.dataset.conversationId);
    });

    // Takaisin listanäkymään kapealla näytöllä
    const backButton = groups.querySelector(".groups-back");

    if (backButton) {
        backButton.addEventListener("click", () => {
            groups.classList.remove("is-reading");
        });
    }

    // Mobiilivalikko
    const menuButton = groups.querySelector(".groups-menu-toggle");

    if (menuButton) {
        menuButton.addEventListener("click", () => {
            const isOpen = groups.classList.toggle("is-menu-open");

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Sulje valikko" : "Avaa valikko"
            );
        });
    }

    // Tarinan linkin käsittely
    messages.addEventListener("click", event => {
        const storyLink = event.target.closest(".groups-story-link");

        if (storyLink?.dataset.storyLink === "anna") {
            showGroupsLinkPreview();
        }

        const backLink = event.target.closest(
            ".groups-story-preview-back"
        );

        if (backLink) {
            openGroupsConversation("oma-tiimi");
        }
    });
}

/* ========================================
   RYHMÄT / KESKUSTELUT -VAIHTO
   ======================================== */

function openGroupsSection(section) {
    if (section !== "teams" && section !== "chats") return;

    const groups = document.querySelector(".groups");
    if (!groups) return;

    groupsActiveSection = section;

    groupsActiveConversation = section === "teams"
        ? "oma-tiimi"
        : "esihenkilo";

    // Korostetaan valittu vasemman valikon painike
    groups.querySelectorAll(".groups-nav-button")
        .forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.section === section
            );
        });

    // Suljetaan mobiilivalikko
    groups.classList.remove("is-menu-open", "is-reading");

    const menuButton = groups.querySelector(".groups-menu-toggle");

    if (menuButton) {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Avaa valikko");
    }

    renderGroupsList();
    openGroupsConversation(groupsActiveConversation, false);
}

/* ========================================
   KESKIPALSTAN LISTA
   ======================================== */

function renderGroupsList() {
    const list = document.getElementById("groups-list");
    const title = document.getElementById("groups-list-title");

    if (!list || !title) return;

    const isTeams = groupsActiveSection === "teams";
    const items = isTeams ? groupsTeams : groupsChats;

    title.textContent = isTeams ? "Ryhmät" : "Keskustelut";

    list.innerHTML = "";

    items.forEach(item => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "groups-list-item";
        button.dataset.conversationId = item.id;

        const icon = document.createElement("span");

        icon.className = isTeams
            ? `groups-group-icon ${item.colorClass}`
            : "groups-person-icon";

        icon.setAttribute("aria-hidden", "true");

        const name = document.createElement("span");
        name.textContent = item.name;


        button.append(icon, name);

        // Ilmoituspallo tarinan tärkeisiin keskusteluihin
        if (
            (item.id === "oma-tiimi" || item.id === "esihenkilo") &&
            groupsAnswers[item.id] === undefined
        ) {
            const notification = document.createElement("span");
            notification.className = "groups-notification";
            notification.textContent = "1";
            notification.setAttribute("aria-label", "1 käsittelemätön viesti");

            button.appendChild(notification);
        }

        list.appendChild(button);

    });
}

/* ========================================
   KESKUSTELUN AVAAMINEN
   ======================================== */

function openGroupsConversation(conversationId, showMessage = true) {
    const groups = document.querySelector(".groups");

    const title = document.getElementById(
        "groups-conversation-title"
    );

    const messages = document.getElementById("groups-messages");
    const replies = document.getElementById("groups-replies");

    const conversation = groupsConversations[conversationId];

    if (!groups || !title || !messages || !replies || !conversation) {
        return;
    }

    groupsActiveConversation = conversationId;

    // Kapealla näytöllä siirrytään keskustelunäkymään
    if (showMessage) {
        groups.classList.add("is-reading");
    }

    // Korostetaan valittu ryhmä tai keskustelu
    groups.querySelectorAll(".groups-list-item")
        .forEach(button => {
            const isActive =
                button.dataset.conversationId === conversationId;

            button.classList.toggle("active", isActive);
            button.setAttribute("aria-pressed", String(isActive));
        });

    title.textContent = conversation.title;

    // Tyhjennetään vanhat viestit ja vastausvaihtoehdot
    messages.innerHTML = "";
    replies.innerHTML = "";

    // Näytetään keskustelun viestit
    if (conversation.messages.length === 0) {
        messages.innerHTML = `
            <p class="groups-empty-message">
                Tässä keskustelussa ei ole vielä viestejä.
            </p>
        `;
        return;
    }

    conversation.messages.forEach(message => {
        const item = document.createElement("article");
        item.className = "groups-message";

        item.innerHTML = `
            <span
                class="groups-avatar ${message.avatarClass}"
                aria-hidden="true">
            </span>

            <div class="groups-message-content">
                <div class="groups-message-meta">
                    <span class="groups-message-sender">
                        ${message.sender}
                    </span>

                    ${message.time
                ? `<span class="groups-message-time">
                               ${message.time}
                           </span>`
                : ""}
                </div>

                <div class="groups-message-bubble">
                    ${message.body}
                </div>
            </div>
        `;

        messages.appendChild(item);
    });

    messages.style.display = "flex";
    replies.style.display = "none";

    const selectedAnswer = groupsAnswers[conversationId];

    if (selectedAnswer !== undefined) {
        // Näytetään pelaajan jo antama vastaus
        const ownMessage = document.createElement("article");
        ownMessage.className = "groups-message is-own";

        const content = document.createElement("div");
        content.className = "groups-message-content";

        const bubble = document.createElement("div");
        bubble.className = "groups-message-bubble";
        bubble.textContent =
            groupsAnswerOptions[conversationId][selectedAnswer];

        content.appendChild(bubble);
        ownMessage.appendChild(content);
        messages.appendChild(ownMessage);

    } else if (groupsAnswerOptions[conversationId]) {
        // Näytetään painike vain vastaamattomassa keskustelussa
        const button = document.createElement("button");
        button.type = "button";
        button.className = "groups-reply-button groups-answer-trigger";
        button.textContent = "Vastaa viestiin";

        button.addEventListener("click", () => {
            messages.style.display = "none";
            replies.style.display = "flex";
        });

        messages.appendChild(button);
        renderGroupsReplies(conversationId);
    }
}


/* ========================================
   ANNAN LINKIN TESTINÄKYMÄ
   ======================================== */

/*
 * Linkkiä ei avata oikeaan verkkosivustoon.
 * Simuloidaan tarinan tilanne paikallisesti.
 */

function showGroupsLinkPreview() {
    const messages = document.getElementById("groups-messages");
    const replies = document.getElementById("groups-replies");

    if (!messages || !replies) return;

    messages.innerHTML = `
        <div class="groups-link-preview">
            <h3>Tuntikirjanpitosovellus</h3>

            <p>
                Olet kirjautuneena Annan käyttäjätunnuksilla.
            </p>

            <button
                type="button"
                class="groups-story-preview-back">
                Palaa Groupsiin
            </button>
        </div>
    `;

    replies.innerHTML = "";
}


/* Pelaajan vastausvaihtoehdot */
function renderGroupsReplies(conversationId) {
    const replies = document.getElementById("groups-replies");
    if (!replies) return;

    replies.innerHTML = "";

    // Vastausta ei voi antaa toista kertaa
    if (groupsAnswers[conversationId] !== undefined) return;

    const options = groupsAnswerOptions[conversationId];
    if (!options) return;

    options.forEach((answer, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "groups-reply-button";
        button.textContent =
            `${String.fromCharCode(65 + index)}. ${answer}`;

        button.addEventListener("click", () => {
            if (groupsAnswers[conversationId] !== undefined) return;

            // Tallennetaan vastaus
            groupsAnswers[conversationId] = index;

            localStorage.setItem(
                "groups-answers",
                JSON.stringify(groupsAnswers)
            );

            // Tallennetaan vastaus ja pisteet yhteiseen raporttiin
            const questionId = groupsQuestionIds[conversationId];
            const points = groupsAnswerPoints[conversationId][index];

            window.savePoints(questionId, points, answer);

            // Päivitetään keskustelu ja ilmoitukset
            renderGroupsList();
            openGroupsConversation(conversationId, false);
            updateGroupsNotifications();

            // Tarkistetaan, onko molempiin kysymyksiin vastattu
            showGroupsNapsIfReady();
        });

        replies.appendChild(button);
    });

    // Paluu viestin lukemiseen
    const backButton = document.createElement("button");
    backButton.type = "button";
    backButton.className = "groups-reply-button";
    backButton.textContent = "← Takaisin viestiin";

    backButton.addEventListener("click", () => {
        replies.style.display = "none";
        document.getElementById("groups-messages").style.display = "flex";
    });

    replies.appendChild(backButton);
}


/* Ilmoituspallojen päivittäminen */
function updateGroupsNotifications() {
    document.querySelectorAll(
        ".groups-nav-button[data-section]"
    ).forEach(button => {

        const conversationId = button.dataset.section === "teams"
            ? "oma-tiimi"
            : "esihenkilo";

        // Poistetaan vanha ilmoituspallo
        button.querySelector(".groups-notification")?.remove();

        // Lisätään pallo vain, jos tehtävään ei ole vastattu
        if (groupsAnswers[conversationId] === undefined) {
            const badge = document.createElement("span");
            badge.className = "groups-notification";
            badge.textContent = "1";
            button.appendChild(badge);
        }
    });
}

function showGroupsNapsIfReady() {
    // Ilmoitus näytetään vasta molempien vastausten jälkeen
    const questionIds = Object.keys(groupsAnswerOptions);

    const allCompleted = questionIds.every(
        id => groupsAnswers[id] !== undefined
    );

    if (!allCompleted) return;

    // Ei näytetä uudestaan saman pelikerran aikana
    if (localStorage.getItem("groups-naps-seen") === "true") return;

    // Varmistetaan, ettei ilmoitusta lisätä kahdesti
    const groups = document.querySelector(".groups");
    if (!groups || groups.querySelector(".groups-naps-overlay")) return;

    const overlay = document.createElement("div");
    overlay.className = "groups-naps-overlay";

    overlay.innerHTML = `
        <div class="groups-naps-dialog"
             role="status"
             aria-label="Napsiksen ilmoitus">

            <img
                src="../../assets/images/napsis.png"
                alt="Napsis"
                class="groups-naps-avatar"
            >

            <div class="groups-naps-message">
                <p class="groups-naps-bubble">
                    Groupsin keskustelut on nyt käyty läpi!
                    Voit palata työpöydälle jatkamaan työpäivää.
                </p>

                <button type="button" class="groups-naps-close">
                    Selvä!
                </button>
            </div>
        </div>
    `;

    groups.appendChild(overlay);

    const closeButton = overlay.querySelector(".groups-naps-close");
    closeButton.focus();

    closeButton.addEventListener("click", () => {
        localStorage.setItem("groups-naps-seen", "true");
        overlay.remove();
    });
}





