const aloitaPainike = document.getElementById("aloita-painike");

aloitaPainike.addEventListener("click", function () {
    resetGame();
    startTimer();

    window.location.href = "./views/login/login.html";
});