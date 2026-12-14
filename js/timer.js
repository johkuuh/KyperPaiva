
const GAME_DURATION = 10 * 60 * 1000;

const END_TIME_KEY = "gameEndTime";
const GAME_STATUS_KEY = "gameStatus";

let timerInterval = null;

// Käynnistä uusi peli
function startTimer() {
    resetTimer();

    localStorage.setItem(
        END_TIME_KEY,
        Date.now() + GAME_DURATION
    );

    localStorage.setItem(GAME_STATUS_KEY, "running");
}

// Hae jäljellä oleva aika
function getRemainingTime() {
    const endTime = Number(
        localStorage.getItem(END_TIME_KEY)
    );

    if (!endTime) return 0;

    return Math.max(
        0,
        Math.ceil((endTime - Date.now()) / 1000)
    );
}

// Päivitä ajastimen näyttö
function updateTimer() {
    const timer = document.getElementById("timer");

    if (!timer) return;

    const remaining = getRemainingTime();

    const minutes = Math.floor(remaining / 60);
    const seconds = remaining % 60;

    timer.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    if (remaining <= 60) {
        timer.classList.add("timer-warning");
    } else {
        timer.classList.remove("timer-warning");
    }

    if (remaining <= 0) {
        endTimer();
    }
}

// Päätä peli
function endTimer() {
    if (localStorage.getItem(GAME_STATUS_KEY) === "finished") {
        return;
    }

    localStorage.setItem(GAME_STATUS_KEY, "finished");

    clearInterval(timerInterval);

    window.location.href = "/views/report/report.html";
}

// Alusta ajastin jokaisessa pelinäkymässä
function initializeTimer() {
    if (localStorage.getItem(GAME_STATUS_KEY) !== "running") {
        return;
    }

    if (timerInterval) {
        clearInterval(timerInterval);
    }

    updateTimer();

    timerInterval = setInterval(updateTimer, 1000);
}

// Nollaa ajastin
function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;

    localStorage.removeItem(END_TIME_KEY);
    localStorage.removeItem(GAME_STATUS_KEY);
}
