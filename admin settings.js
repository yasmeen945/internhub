// Admin settings page: account, password, preferences, logout.
// Dark mode uses the same "darkMode" key as the other admin pages.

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
        const sw = document.getElementById("setDark");
        if (sw) { sw.checked = document.body.classList.contains("dark"); }
    });
}

const meAdmin = IH.requireRole("admin");

function settingsKey() { return "ih_admin_settings_" + (meAdmin ? meAdmin.email : ""); }

function loadSettings() {
    try { return JSON.parse(localStorage.getItem(settingsKey())) || {}; } catch (e) { return {}; }
}
function saveSettings(data) {
    try { localStorage.setItem(settingsKey(), JSON.stringify(data)); } catch (e) {}
}

const settings = loadSettings();

const sName = document.getElementById("sName");
const sEmail = document.getElementById("sEmail");
if (sName) { sName.value = settings.name || (meAdmin ? meAdmin.name : "Admin"); }
if (sEmail) { sEmail.value = settings.email || (meAdmin ? meAdmin.email : "admin@internhub.com"); }

const accountForm = document.getElementById("accountForm");
if (accountForm) {
    accountForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const note = document.getElementById("accountNote");
        const name = sName.value.trim();
        const email = sEmail.value.trim();
        if (!name || !email) {
            note.textContent = "Name and email are required.";
            note.style.color = "#c0392b";
            return;
        }
        if (!IH.validEmail(email)) {
            note.textContent = "That email does not look right.";
            note.style.color = "#c0392b";
            return;
        }
        settings.name = name;
        settings.email = email;
        saveSettings(settings);
        document.querySelectorAll(".admin-info strong").forEach(function (el) { el.textContent = name; });
        note.textContent = "Saved.";
        note.style.color = "";
        setTimeout(function () { note.textContent = ""; }, 2500);
    });
}

const passwordForm = document.getElementById("passwordForm");
if (passwordForm) {
    passwordForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const note = document.getElementById("passwordNote");
        const current = document.getElementById("sCurrent").value;
        const next = document.getElementById("sNew").value;
        const confirm = document.getElementById("sConfirm").value;
        if (!current) { note.textContent = "Enter your current password."; note.style.color = "#c0392b"; return; }
        if (next.length < 8) { note.textContent = "The new password needs at least 8 characters."; note.style.color = "#c0392b"; return; }
        if (next !== confirm) { note.textContent = "The two passwords are not the same."; note.style.color = "#c0392b"; return; }
        note.textContent = "Password changed.";
        note.style.color = "";
        passwordForm.reset();
        setTimeout(function () { note.textContent = ""; }, 2500);
    });
}

// ---- preferences ----
const setDark = document.getElementById("setDark");
const setInternships = document.getElementById("setInternships");
const setReports = document.getElementById("setReports");

if (setDark) {
    setDark.checked = document.body.classList.contains("dark");
    setDark.addEventListener("change", function () {
        document.body.classList.toggle("dark", setDark.checked);
        localStorage.setItem("darkMode", setDark.checked ? "on" : "off");
        paintDarkBtn();
        settings.darkMode = setDark.checked;
        saveSettings(settings);
    });
}
if (setInternships) {
    setInternships.checked = settings.internshipEmails !== false;
    setInternships.addEventListener("change", function () {
        settings.internshipEmails = setInternships.checked;
        saveSettings(settings);
    });
}
if (setReports) {
    setReports.checked = settings.reportEmails !== false;
    setReports.addEventListener("change", function () {
        settings.reportEmails = setReports.checked;
        saveSettings(settings);
    });
}

// ---- logout ----
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
    logoutBtn.addEventListener("click", function (event) {
        event.preventDefault();
        if (confirm("Are you sure you want to log out?")) {
            IH.logout();
            window.location.href = "login.html";
        }
    });
}
const settingsLogout = document.getElementById("settingsLogout");
if (settingsLogout) {
    settingsLogout.addEventListener("click", function () {
        if (confirm("Log out now?")) {
            IH.logout();
            window.location.href = "login.html";
        }
    });
}
