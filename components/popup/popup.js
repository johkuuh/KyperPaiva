// KyberPäivä – Salasanahuijaus-popup

document.addEventListener("DOMContentLoaded", async () => {

    // Popup kuuluu vain ensimmäiseen Desktop-näkymään
    if (document.body.dataset.assistantPage !== "desktop") return;

    const screen = document.querySelector(".computer-screen");
    if (!screen) return;

    // Jos popup on jo suljettu tämän pelikerran aikana,
    // sallitaan Napsiksen käynnistyminen suoraan.
    if (localStorage.getItem("password-popup-closed") === "true") {
        document.dispatchEvent(new Event("passwordPopupClosed"));
        return;
    }

    try {
        // Haetaan popupin HTML
        const response = await fetch("../../components/popup/popup.html");

        if (!response.ok) {
            throw new Error("Popupin lataaminen epäonnistui.");
        }

        const html = await response.text();

        // Lisätään popup tietokoneen näytön sisälle
        screen.insertAdjacentHTML("beforeend", html);

        const popup = document.getElementById("password-popup");
        const closeButton = document.getElementById("password-popup-close");

        if (!popup || !closeButton) return;

        // Näytetään popup 5 sekunnin kuluttua
        setTimeout(() => {
            popup.hidden = false;
            closeButton.focus();
        }, 2000);

        // Suljetaan popup punaisesta rastista
        closeButton.addEventListener("click", () => {
            popup.hidden = true;

            localStorage.setItem("password-popup-closed", "true");

            // Ilmoitetaan Napsikselle, että se saa käynnistyä
            document.dispatchEvent(new Event("passwordPopupClosed"));
        });

    } catch (error) {
        console.error("Salasanapopupin virhe:", error);
    }
});