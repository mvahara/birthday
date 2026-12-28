const openButton = document.getElementById("openLetter");
const envelope = document.getElementById("envelope");
const letterContent = document.getElementById("letterContent");

openButton.addEventListener("click", function () {

    envelope.style.display = "none";

    letterContent.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});