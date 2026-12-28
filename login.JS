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

const loginForm = document.querySelector(".login-form");
if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const error = document.getElementById("formError");
        error.textContent = "";
        IH.login(email, password).then(function (result) {
            if (!result.ok) { error.textContent = result.error; return; }
            window.location.href = IH.homeFor(result.user.role);
        });
    });
}

// show / hide the password
document.querySelectorAll(".eye").forEach(function (eye) {
    eye.addEventListener("click", function () {
        const box = eye.closest(".password-box") || eye.parentElement;
        const input = box ? box.querySelector("input") : null;
        if (!input) { return; }
        const showing = input.type === "text";
        input.type = showing ? "password" : "text";
        eye.textContent = showing ? "◉" : "◎";
    });
});

// Continue with Google
// Demo sign-in: it creates/logs in a student account for the email written above.
// A real Google sign-in needs the site hosted on a domain + a Google Cloud OAuth client ID.
const googleBtn = document.querySelector(".google-btn");
if (googleBtn) {
    googleBtn.addEventListener("click", function () {
        const error = document.getElementById("formError");
        const emailInput = document.getElementById("email");
        const email = (emailInput.value || "").trim() || "student@internhub.com";

        if (!IH.validEmail(email)) {
            error.textContent = "Write your email first, then press Continue with Google.";
            emailInput.focus();
            return;
        }

        error.textContent = "";
        googleBtn.disabled = true;
        googleBtn.textContent = "Signing in as " + email + " ...";

        // an account already made with Google, or the demo account
        IH.login(email, "google-oauth")
            .then(function (r) { return r.ok ? r : IH.login(email, "123456"); })
            .then(function (r) {
                if (r.ok) { return r; }
                // a brand new email: create a student account for it
                const raw = email.split("@")[0].replace(/[._-]+/g, " ").replace(/[0-9]+$/, "").trim();
                const name = raw ? raw.charAt(0).toUpperCase() + raw.slice(1) : "Student";
                return IH.register({ name: name, email: email, password: "google-oauth", role: "student" })
                    .then(function () { return IH.login(email, "google-oauth"); });
            })
            .then(function (result) { return finishGoogle(result); });

        function finishGoogle(result) {
        if (!result.ok) {
            googleBtn.disabled = false;
            googleBtn.innerHTML = '<span class="google-icon">G</span> Continue with Google';
            error.textContent = "Could not sign in with this email.";
            return;
        }

        setTimeout(function () {
            window.location.href = IH.homeFor(result.user.role);
        }, 700);
        }
    });
}