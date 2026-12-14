// Nollataan edellisen pelikerran tallennetut tiedot
function resetGame() {
    const keys = [
        "points",
        "answertext",
        "groups-answers",
        "groups-naps-seen",
        "workmail-choices-1",
        "workmail-choices-2",
        "workmail-naps-seen-1",
        "workmail-naps-seen-2",
        "workmail-hr-warning-2",
        "desktop-choice",
        "desktop5-popup-seen",
        "password-popup-closed"
    ];

    keys.forEach(key => localStorage.removeItem(key));
}