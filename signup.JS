const darkModeBtn = document.getElementById("darkModeBtn");

if (localStorage.getItem("darkMode") === "on") {
    document.body.classList.add("dark");
}

function paintDarkBtn() {
    if (!darkModeBtn) { return; }
    const on = document.body.classList.contains("dark");
    darkModeBtn.textContent = on ? "\u2600\uFE0F Light Mode" : "\uD83C\uDF19 Dark Mode";
}
paintDarkBtn();

if (darkModeBtn) {

    darkModeBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("darkMode", "on");
        } else {
            localStorage.setItem("darkMode", "off");
        }

        paintDarkBtn();

    });

}