document.addEventListener("DOMContentLoaded", () => {

    const popup = document.getElementById("welcome-popup");

    if (!popup) return;

    const options = popup.querySelectorAll(".popup-option");

    // Tarkistetaan, onko Desktop 5:n popup jo kuitattu
    if (
        document.body.dataset.assistantPage === "desktop5" &&
        localStorage.getItem("desktop5-popup-seen") === "true"
    ) {
        popup.style.display = "none";
        return;
    }

    options.forEach(option => {

        option.addEventListener("click", (event) => {

            event.preventDefault();

            const choice = option.dataset.choice;

            if (!choice) return;

            const answerText = option.textContent.trim();
            const isDesktop5 =
                document.body.dataset.assistantPage === "desktop5";

            // Suljetaan popup valinnan jälkeen
            popup.style.display = "none";

            // Tallennetaan valinta
            localStorage.setItem("desktop-choice", choice);

            if (isDesktop5) {

                // Merkitään popup kuitatuksi
                localStorage.setItem("desktop5-popup-seen", "true");

                // Tallennetaan pisteet
                const points = Number(option.dataset.points);

                try {
                    savePoints("desktop5", points, answerText);

                    console.log("Vastaus tallennettu:", choice);
                    console.log("Pisteet:", points);

                } catch (error) {
                    console.error("Pisteiden tallennus epäonnistui:", error);
                }

                // Desktop 5: käynnistetään Napsis vasta pelaajan valinnan jälkeen
                document.dispatchEvent(
                    new Event("desktop5ChoiceMade")
                );

            }

            console.log("Pelaajan valinta:", choice);

        });

    });

});