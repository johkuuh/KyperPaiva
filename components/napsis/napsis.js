/* SIVUKOHTAISET VIESTIT */

const napsisMessages = {

    desktop: [
        "Hei! Minä olen Napsis, autan sinua työpäivän aikana.",
        "Olet nyt työpöytä-näkymässä. Pääset muihin sovelluksiin klikkaamalla työpöydän kuvakkeita.",
        "Näyttää siltä, että sinulle on tullut sähköpostia! Käy katsomassa, mitä sieltä löytyy."
    ],

    desktop2: [
        "Tervetuloa takaisin työpödälle!",
        "Mennään Groupsiin katsomaan, mitä työyhteisössä tapahtuu!"
    ],

    desktop3: [
        "Tekoäly helpottaa työntekoa monin tavoin.",
        "Käydäänpä vilkaisemassa, miten se voi auttaa sinun työpäivässäsi!"
    ],

    desktop4: [
        "Tervetuloa takaisin!",
        "Kuulostaa siltä, että sait juuri viestin työpuhelimeesi!",
        "Voit avata puhelimen klikkaamalla näytön alapuolella olevaa painiketta."
    ],

    desktop5: [
        "Hyvä, että se on hoidettu!",
        "Sähköpostiisi on tullut taukosi aikana viestejä, kannattaa käydä katsomassa ne."
    ]

};


/* LADATAAN NAPSIKSEN HTML */

document.addEventListener("DOMContentLoaded", async () => {

    const container = document.getElementById("assistant-container");

    if (!container) {
        console.warn("Napsis: assistant-container puuttuu.");
        return;
    }

    try {

        const response = await fetch(
            "../../components/napsis/napsis.html"
        );

        if (!response.ok) {
            throw new Error("Napsiksen HTML:n lataaminen epäonnistui.");
        }

        const html = await response.text();

        container.innerHTML = html;

        initializeNapsis();

    } catch (error) {

        console.error("Napsis-virhe:", error);

    }

});


/* NAPSIKSEN ALUSTUS */

function initializeNapsis() {

    const popup = document.getElementById("napsis-popup");
    const bubble = document.getElementById("napsis-bubble");
    const character = document.getElementById("napsis-hahmo");
    const message = document.getElementById("napsis-message");

    const nextButton = document.getElementById("napsis-next");
    const closeButton = document.getElementById("napsis-close");

    if (!popup || !bubble || !character || !message ||
        !nextButton || !closeButton) {
        console.error("Napsiksen elementtejä puuttuu.");
        return;
    }

    // Tunnistetaan nykyinen sivu
    const currentPage = document.body.dataset.assistantPage;

    // Haetaan sivukohtaiset viestit
    const messages = napsisMessages[currentPage] || [
        "Hei! Olen Napsis. Miten voin auttaa?"
    ];

    let currentIndex = 0;


    /* Näytä viesti */

    function showMessage() {

        message.textContent = messages[currentIndex];

        bubble.classList.add("napsis-bubble-visible");

    }


    /* Piilota viesti */

    function hideBubble() {

        bubble.classList.remove("napsis-bubble-visible");

    }


    /* Seuraava vinkki */

    nextButton.addEventListener("click", () => {

        currentIndex = (currentIndex + 1) % messages.length;

        showMessage();

    });


    /* Hahmon klikkaus */

    character.addEventListener("click", () => {

        const isVisible = bubble.classList.contains(
            "napsis-bubble-visible"
        );

        if (isVisible) {
            hideBubble();
        } else {
            showMessage();
        }

    });


    /* Sulje-painike */

    closeButton.addEventListener("click", hideBubble);


    /* Sisääntulo */

function showNapsis() {
    popup.classList.add("napsis-visible");

    // Puhekupla näkyviin pienellä viiveellä
    setTimeout(() => {
        showMessage();
    }, 700);
}

// Desktop 1: odotetaan salasanahuijauspopupin sulkemista
if (currentPage === "desktop" &&
    localStorage.getItem("password-popup-closed") !== "true") {

    document.addEventListener("passwordPopupClosed", showNapsis, {
        once: true
    });

// Desktop 5: odotetaan lukitsemiskysymykseen vastaamista
} else if (currentPage === "desktop5" &&
    localStorage.getItem("desktop5-popup-seen") !== "true") {

    document.addEventListener("desktop5ChoiceMade", showNapsis, {
        once: true
    });

} else {
    // Muiden sivujen alkuperäinen toiminta
    setTimeout(showNapsis, 3500);
}

}