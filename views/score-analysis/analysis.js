

const raporttiin = document.getElementById("raporttiin");
const uudelleen = document.getElementById("uudelleen");
const lopeta = document.getElementById("lopeta");


// Paluu yleiseen raporttiin
raporttiin.addEventListener("click", function () {

    window.location.href = "../report/report.html";

});


// Pelin uudelleen aloittaminen
uudelleen.addEventListener("click", function () {

    const vastaus = confirm(
        "Haluatko varmasti aloittaa pelin uudelleen?"
    );

    if (vastaus) {
        resetGame();
        window.location.href = "../login/login.html";
    }

});


// Pelin lopettaminen
lopeta.addEventListener("click", function () {

    const vastaus = confirm(
        "Haluatko varmasti lopettaa pelin?"
    );

    if (vastaus) {
        window.location.href = "../Welcome/Welcome.html";
    }

});

