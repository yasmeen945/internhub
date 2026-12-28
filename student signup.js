const darkModeBtn = document.getElementById("darkModeBtn");

if (localStorage.getItem("darkMode") === "on") {
    document.body.classList.add("dark");
}

function paintDarkBtn() {
    if (!darkModeBtn) { return; }
    darkModeBtn.textContent = document.body.classList.contains("dark") ? "\u2600\uFE0F Light Mode" : "\uD83C\uDF19 Dark Mode";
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

// CV upload (demo): saves file name and shows sample extracted skills
const DEMO_SKILLS = ["HTML", "CSS", "JavaScript", "Git"];
const cvInput = document.getElementById("cvFile");
const cvDrop = document.getElementById("cvDrop");
const cvFileName = document.getElementById("cvFileName");

function showCvName(name) {
    if (cvFileName) {
        cvFileName.textContent = name || "Choose a PDF file";
    }
    if (cvDrop) {
        cvDrop.classList.toggle("has-file", Boolean(name));
    }
}

if (cvDrop && cvInput) {
    ["dragenter", "dragover"].forEach(function (type) {
        cvDrop.addEventListener(type, function (e) {
            e.preventDefault();
            cvDrop.classList.add("is-over");
        });
    });
    ["dragleave", "drop"].forEach(function (type) {
        cvDrop.addEventListener(type, function (e) {
            e.preventDefault();
            cvDrop.classList.remove("is-over");
        });
    });
    cvDrop.addEventListener("drop", function (e) {
        try {
            const dropped = e.dataTransfer.files;
            if (!dropped || !dropped.length) { return; }
            const transfer = new DataTransfer();
            transfer.items.add(dropped[0]);
            cvInput.files = transfer.files;
            cvInput.dispatchEvent(new Event("change"));
        } catch (err) {}
    });
}

if (cvInput) {
    cvInput.addEventListener("change", function () {
        const file = cvInput.files[0];
        const status = document.getElementById("cvStatus");
        const chips = document.getElementById("cvSkills");
        if (!file) { showCvName(""); return; }
        if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
            status.textContent = "Please upload a PDF file.";
            cvInput.value = "";
            showCvName("");
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            status.textContent = "File is too large (max 5 MB).";
            cvInput.value = "";
            showCvName("");
            return;
        }
        try { localStorage.setItem("cvName", file.name); } catch (e) {}
        showCvName(file.name);
        status.textContent = "✓ " + file.name + " uploaded. Skills found (demo), you can edit them below:";
        chips.innerHTML = DEMO_SKILLS.map(function (k) { return "<span>" + k + "</span>"; }).join("");
        const skills = document.getElementById("skills");
        if (skills && !skills.value) { skills.value = DEMO_SKILLS.join(", "); }
    });
}


const signupBtn = document.getElementById("studentSignupBtn");
if (signupBtn) {
    signupBtn.addEventListener("click", function () {
        const name = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirm = document.getElementById("confirm-password").value;
        const error = document.getElementById("formError");
        if (!name) { error.textContent = "Please enter your full name."; return; }
        if (!IH.validEmail(email)) { error.textContent = "Please enter a valid email."; return; }
        if (password.length < 6) { error.textContent = "Password must be at least 6 characters."; return; }
        if (password !== confirm) { error.textContent = "Passwords do not match."; return; }
        error.textContent = "";
        IH.register({
            name: name, email: email, password: password, role: "student",
            specialization: document.getElementById("specialization").value || "Frontend",
            skills: document.getElementById("skills").value.trim()
        }).then(function (result) {
            if (!result.ok) { error.textContent = result.error; return null; }
            return IH.login(email, password);
        }).then(function (login) {
            if (!login) { return; }
            if (!login.ok) { error.textContent = login.error; return; }
            window.location.href = "skill-test.html";
        });
    });
}
