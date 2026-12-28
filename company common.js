// Shared across all company pages: role check, dark mode, logout, header name.
const meCompany = IH.requireRole("company");

// ---- Dark mode (button label follows the state on every page) ----
const darkModeBtn = document.getElementById("darkModeBtn");
function paintDarkBtn() {
    if (!darkModeBtn) { return; }
    const on = document.body.classList.contains("dark");
    darkModeBtn.textContent = on ? "\u2600\uFE0F Light Mode" : "\uD83C\uDF19 Dark Mode";
}
if (localStorage.getItem("darkMode") === "on") {
    document.body.classList.add("dark");
}
paintDarkBtn();
if (darkModeBtn) {
    darkModeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark");
        localStorage.setItem("darkMode", document.body.classList.contains("dark") ? "on" : "off");
        paintDarkBtn();
    });
}

// ---- Logout ----
const logoutButton = document.querySelector("#logoutBtn");
if (logoutButton) {
    logoutButton.addEventListener("click", function (event) {
        event.preventDefault();
        if (confirm("Are you sure you want to log out?")) {
            IH.logout();
            window.location.href = "login.html";
        }
    });
}

// ---- Company name in the header ----
if (meCompany) {
    document.querySelectorAll(".company-user strong").forEach(function (el) {
        el.textContent = meCompany.name;
    });
}

// ---- Small shared stores so pages agree with each other ----
function ihApplicantKey() { return "ih_applicants_" + (meCompany ? meCompany.email : ""); }
function ihApplicantStatuses() {
    try { return JSON.parse(localStorage.getItem(ihApplicantKey())) || {}; } catch (e) { return {}; }
}
function ihSetApplicantStatus(name, status) {
    const map = ihApplicantStatuses();
    map[name] = status;
    try { localStorage.setItem(ihApplicantKey(), JSON.stringify(map)); } catch (e) {}
}
function ihTaskKey() { return "ih_taskratings_" + (meCompany ? meCompany.email : ""); }
function ihTaskRatings() {
    try { return JSON.parse(localStorage.getItem(ihTaskKey())) || {}; } catch (e) { return {}; }
}
function ihSetTaskRating(name, rating, note) {
    const map = ihTaskRatings();
    map[name] = { rating: rating, note: note || "" };
    try { localStorage.setItem(ihTaskKey(), JSON.stringify(map)); } catch (e) {}
}
function ihPostedKey() { return "ih_posted_" + (meCompany ? meCompany.email : ""); }
function ihPosted() {
    try { return JSON.parse(localStorage.getItem(ihPostedKey())) || []; } catch (e) { return []; }
}
function ihSavePosted(list) {
    try { localStorage.setItem(ihPostedKey(), JSON.stringify(list)); } catch (e) {}
}

// ---- Demo tasks the company already posted (seeded once so the table is never empty) ----
function ihTaskPresets() {
    return [
        { type: "task", title: "Build a Landing Page", field: "Frontend", level: "Intermediate", date: "May 20" },
        { type: "task", title: "Write SQL Queries", field: "Backend", level: "Beginner", date: "May 24" },
        { type: "task", title: "Design a Mobile Onboarding Flow", field: "UI/UX", level: "Intermediate", date: "May 28" }
    ];
}
function ihSeedPosted() {
    const seededKey = "ih_posted_seeded_" + (meCompany ? meCompany.email : "");
    try {
        if (localStorage.getItem(seededKey) === "1") { return; }
        const list = ihPosted();
        if (!list.length) { ihSavePosted(ihTaskPresets()); }
        localStorage.setItem(seededKey, "1");
    } catch (e) {}
}
ihSeedPosted();
