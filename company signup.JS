// Company sign up: creates the company account, saves its details and starts the session.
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
        localStorage.setItem("darkMode", document.body.classList.contains("dark") ? "on" : "off");
        paintDarkBtn();
    });
}

// show / hide the password inside each .password-box
document.querySelectorAll(".password-box .eye").forEach(function (eye) {
    eye.addEventListener("click", function () {
        const input = eye.parentNode.querySelector("input");
        if (!input) { return; }
        const hidden = input.type === "password";
        input.type = hidden ? "text" : "password";
        eye.textContent = hidden ? "\u25C9" : "\u25CE";
    });
});

const companyForm = document.getElementById("companySignupForm");
if (companyForm) {
    companyForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("company-name").value.trim();
        const email = document.getElementById("email").value.trim();
        const sector = document.getElementById("sector").value;
        const size = document.getElementById("company-size").value;
        const location = document.getElementById("location").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const website = document.getElementById("website").value.trim();
        const password = document.getElementById("password").value;
        const confirm = document.getElementById("confirm-password").value;
        const terms = document.getElementById("terms").checked;
        const error = document.getElementById("formError");

        error.textContent = "";

        if (name.length < 2) { error.textContent = "Please enter the company name."; return; }
        if (!sector) { error.textContent = "Please choose a sector."; return; }
        if (!size) { error.textContent = "Please choose the company size."; return; }
        if (!location) { error.textContent = "Please enter the company location."; return; }
        if (!phone) { error.textContent = "Please enter a phone number."; return; }
        if (!IH.validEmail(email)) { error.textContent = "Please enter a valid email."; return; }
        if (password.length < 6) { error.textContent = "Password must be at least 6 characters."; return; }
        if (password !== confirm) { error.textContent = "Passwords do not match."; return; }
        if (!terms) { error.textContent = "Please agree to the terms and privacy policy."; return; }

        error.textContent = "";
        IH.register({ name: name, email: email, password: password, role: "company" })
            .then(function (result) {
                if (!result.ok) { error.textContent = result.error; return null; }
                return IH.login(email, password);
            })
            .then(function (login) {
                if (!login) { return; }
                if (!login.ok) { error.textContent = login.error; return; }

                // the company profile page reads this, so the fields are already filled in
                try {
                    localStorage.setItem("ih_company_profile_" + email, JSON.stringify({
                        name: name,
                        sector: sector,
                        website: website,
                        email: email,
                        phone: phone,
                        location: location,
                        size: size
                    }));
                } catch (e) {}

                window.location.href = "company dashboard.html";
            });
    });
}
