
let aika = 30;
let ajastin;

function aloitaLaskuri() {

    clearInterval(ajastin);

    aika = 20;

    document.getElementById("laskuri").textContent =
        aika + " sek";

    document.getElementById("teksti").style.display = "flex";

    document.getElementById("loppu").textContent = "";

    document.getElementById("uudelleen").textContent =
        "Aloita uudelleen";

    ajastin = setInterval(function() {

        aika--;

        document.getElementById("laskuri").textContent =
            aika + " sek";

        if (aika <= 0) {

            clearInterval(ajastin);

            document.getElementById("teksti").style.display = "none";

            document.getElementById("loppu").textContent =
                "Kahvitauko ohi! Takaisin töiden pariin.";

            document.getElementById("uudelleen").textContent =
                "Palaa työpöydälle";
        }

    }, 1000);
}

function napinToiminto() {

    if (aika <= 0) {
        window.location.href = "../desktop/desktop5.html";
    } else {
        aloitaLaskuri();
    }

}

aloitaLaskuri();
