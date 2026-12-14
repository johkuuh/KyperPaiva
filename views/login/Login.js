
// Haetaan HTML-elementit
const lomake = document.getElementById("kirjautumis-lomake");

const kayttajaKentta = document.getElementById("kayttaja");

const salasanaKentta = document.getElementById("salasana");

const virheviesti = document.getElementById("virheviesti");


// Kuunnellaan lomakkeen lähettämistä
lomake.addEventListener("submit", function(event) {

    // Estetään sivun päivittyminen
    event.preventDefault();

    // Haetaan käyttäjän kirjoittamat tiedot
    const kayttaja = kayttajaKentta.value.trim();
    const salasana = salasanaKentta.value.trim();

    // Tarkistetaan, että molemmat kentät ovat täytettyjä
    if (kayttaja !== "" && salasana !== "") {

        // Siirrytään seuraavalle sivulle
        window.location.href = "../desktop/desktop.html";

    } else {

        // Visuaalinen virheilmoitus
        virheviesti.textContent = "Täytä käyttäjätunnus ja salasana!";

    }

});
