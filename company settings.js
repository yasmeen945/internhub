// Company settings page: account, password, preferences.
function settingsKey() { return "ih_company_settings_" + (meCompany ? meCompany.email : ""); }

function loadSettings() {
    try { return JSON.parse(localStorage.getItem(settingsKey())) || {}; } catch (e) { return {}; }
}
function saveSettings(data) {
    try { localStorage.setItem(settingsKey(), JSON.stringify(data)); } catch (e) {}
}

const settings = loadSettings();

const sName = document.getElementById("sName");
const sEmail = document.getElementById("sEmail");
if (sName) { sName.value = settings.name || (meCompany ? meCompany.name : ""); }
if (sEmail) { sEmail.value = settings.email || (meCompany ? meCompany.email : ""); }

document.getElementById("accountForm").addEventListener("submit", function (event) {
    event.preventDefault();
    const note = document.getElementById("accountNote");
    settings.name = sName.value.trim();
    settings.email = sEmail.value.trim();
    if (!settings.name || !settings.email) {
        note.textContent = "Name and email are required.";
        note.style.color = "#c0392b";
        return;
    }
    if (!IH.validEmail(settings.email)) {
        note.textContent = "That email does not look right.";
        note.style.color = "#c0392b";
        return;
    }
    saveSettings(settings);
    document.querySelectorAll(".company-user strong").forEach(function (el) { el.textContent = settings.name; });
    note.textContent = "Saved.";
    note.style.color = "";
    setTimeout(function () { note.textContent = ""; }, 2500);
});

document.getElementById("passwordForm").addEventListener("submit", function (event) {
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
    event.target.reset();
    setTimeout(function () { note.textContent = ""; }, 2500);
});

// ---- preferences ----
const setDark = document.getElementById("setDark");
const setApplicants = document.getElementById("setApplicants");
const setTasks = document.getElementById("setTasks");

if (setDark) {
    setDark.checked = document.body.classList.contains("dark");
    setDark.addEventListener("change", function () {
        document.body.classList.toggle("dark", setDark.checked);
        localStorage.setItem("darkMode", setDark.checked ? "on" : "off");
        const btn = document.getElementById("darkModeBtn");
        if (btn) { btn.textContent = setDark.checked ? "\u2600\uFE0F Light Mode" : "\uD83C\uDF19 Dark Mode"; }
        settings.darkMode = setDark.checked;
        saveSettings(settings);
    });
}
if (setApplicants) {
    setApplicants.checked = settings.applicantEmails !== false;
    setApplicants.addEventListener("change", function () {
        settings.applicantEmails = setApplicants.checked;
        saveSettings(settings);
    });
}
if (setTasks) {
    setTasks.checked = settings.taskEmails !== false;
    setTasks.addEventListener("change", function () {
        settings.taskEmails = setTasks.checked;
        saveSettings(settings);
    });
}

document.getElementById("settingsLogout").addEventListener("click", function () {
    if (confirm("Log out now?")) {
        IH.logout();
        window.location.href = "login.html";
    }
});
