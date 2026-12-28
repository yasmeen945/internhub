const favorites = document.querySelectorAll(".favorite");

favorites.forEach(function (heart) {

    heart.addEventListener("click", function () {

        heart.classList.toggle("active");

        if (heart.classList.contains("active")) {
            heart.textContent = "♥";
        } else {
            heart.textContent = "♡";
        }

    });

});
const darkModeBtn = document.getElementById("darkModeBtn");

if (localStorage.getItem("darkMode") === "on") {
    document.body.classList.add("dark");
}

if (darkModeBtn) {

    darkModeBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("darkMode", "on");
        } else {
            localStorage.setItem("darkMode", "off");
        }

    });

}

// Filter internships by specialization
const specializationSelect = document.getElementById("specialization");
if (specializationSelect) {
    specializationSelect.addEventListener("change", function () {
        const chosen = specializationSelect.value;
        document.querySelectorAll(".internship-card").forEach(function (card) {
            const show = chosen === "all" || card.classList.contains(chosen);
            card.style.display = show ? "" : "none";
        });
    });
}
