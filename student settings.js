const me = IHStudent.initShell();

document.getElementById("accountEmail").value = me.email || "";
document.getElementById("accountRole").value = "Student";

// ---------- dark mode ----------
const darkToggle = document.getElementById("darkToggle");
darkToggle.checked = document.body.classList.contains("dark");

darkToggle.addEventListener("change", function () {
    document.body.classList.toggle("dark", darkToggle.checked);
    localStorage.setItem("darkMode", darkToggle.checked ? "on" : "off");
    const btn = document.getElementById("darkModeBtn");
    if (btn) { btn.textContent = darkToggle.checked ? "☀️ Light Mode" : "🌙 Dark Mode"; }
});

// ---------- preferences ----------
const prefs = IHStudent.settings();
document.getElementById("emailToggle").checked = Boolean(prefs.emailNotif);
document.getElementById("taskToggle").checked = Boolean(prefs.taskReminders);

document.getElementById("emailToggle").addEventListener("change", function () {
    IHStudent.saveSettings({ emailNotif: this.checked });
    IHStudent.toast("Preferences saved");
});

document.getElementById("taskToggle").addEventListener("change", function () {
    IHStudent.saveSettings({ taskReminders: this.checked });
    IHStudent.toast("Preferences saved");
});

// ---------- password ----------
const passwordError = document.getElementById("passwordError");

document.getElementById("savePassword").addEventListener("click", function () {
    const current = document.getElementById("currentPassword").value;
    const next = document.getElementById("newPassword").value;
    const confirm = document.getElementById("confirmPassword").value;

    passwordError.className = "error-text";
    passwordError.textContent = "";

    if (!current || !next || !confirm) {
        passwordError.textContent = "Please fill in the three fields.";
        return;
    }

    if (next.length < 6) {
        passwordError.textContent = "The new password must be at least 6 characters.";
        return;
    }

    if (next !== confirm) {
        passwordError.textContent = "The two new passwords do not match.";
        return;
    }

    IH.login(me.email, current).then(function (check) {
        if (!check.ok) {
            passwordError.textContent = "The current password is wrong.";
            return null;
        }
        return IH.resetPassword(me.email, next);
    }).then(function (result) {
        if (!result) { return; }
        if (!result.ok) {
            passwordError.textContent = result.error;
            return;
        }
        afterPasswordChange();
    });

    function afterPasswordChange() {
        document.getElementById("currentPassword").value = "";
        document.getElementById("newPassword").value = "";
        document.getElementById("confirmPassword").value = "";
        passwordError.className = "ok-text";
        passwordError.textContent = "Password updated.";
    }
});

// ---------- session ----------
function doLogout() {
    if (!confirm("Are you sure you want to log out?")) { return; }
    IH.logout();
    window.location.href = "login.html";
}

document.getElementById("logoutBtn2").addEventListener("click", doLogout);

document.getElementById("resetData").addEventListener("click", function () {
    if (!confirm("This clears the applications, tasks and portfolio saved on this device. Continue?")) { return; }
    ["ih_applications", "ih_tasks", "ih_projects", "ih_settings", "internhub_saved", "cvName", "darkMode"].forEach(function (key) {
        try { localStorage.removeItem(key); } catch (e) {}
    });
    IHStudent.toast("Demo data cleared");
    setTimeout(function () { window.location.reload(); }, 700);
});
