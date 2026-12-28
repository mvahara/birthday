const startButton = document.getElementById("startButton");

startButton.addEventListener("click", function () {
    startButton.innerHTML = "THE FILM BEGINS ✨";

    setTimeout(function () {
        startButton.innerHTML = 'START THE FILM <span>→</span>';
    }, 2000);
});