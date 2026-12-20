
const boutonMode = document.querySelector("#bouton-mode");

boutonMode.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode") === true) {
        boutonMode.textContent = "Mode clair";
    } else {
        boutonMode.textContent = "Mode sombre";
    }
});
