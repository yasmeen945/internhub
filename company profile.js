// Company profile page: the company fills in its own details.
function profileKey() { return "ih_company_profile_" + (meCompany ? meCompany.email : ""); }

function loadProfile() {
    try { return JSON.parse(localStorage.getItem(profileKey())) || {}; } catch (e) { return {}; }
}
function saveProfile(data) {
    try { localStorage.setItem(profileKey(), JSON.stringify(data)); } catch (e) {}
}

const form = document.getElementById("profileForm");
const note = document.getElementById("profileNote");

function initials(name) {
    const parts = (name || "TN").split(" ").filter(Boolean);
    if (parts.length === 1) { return parts[0].slice(0, 2).toUpperCase(); }
    return parts.slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase();
}

function paintPreview(data) {
    document.getElementById("pvInitials").textContent = initials(data.name);
    document.getElementById("pvName").textContent = data.name || "TechNova Inc.";
    document.getElementById("pvLine").textContent = (data.sector || "Technology") + " · " + (data.location || "Cairo, Egypt");
    document.getElementById("pvAbout").textContent = data.about || "No description added yet.";
}

const data = loadProfile();
["pName", "pWebsite", "pEmail", "pPhone", "pLocation", "pFounded", "pAbout"].forEach(function (id) {
    const el = document.getElementById(id);
    const field = id.slice(1).toLowerCase();
    if (el && data[field]) { el.value = data[field]; }
});
if (data.sector) { document.getElementById("pSector").value = data.sector; }
if (data.size) { document.getElementById("pSize").value = data.size; }
paintPreview(data);

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const out = {
        name: document.getElementById("pName").value.trim(),
        sector: document.getElementById("pSector").value,
        website: document.getElementById("pWebsite").value.trim(),
        email: document.getElementById("pEmail").value.trim(),
        phone: document.getElementById("pPhone").value.trim(),
        location: document.getElementById("pLocation").value.trim(),
        size: document.getElementById("pSize").value,
        founded: document.getElementById("pFounded").value.trim(),
        about: document.getElementById("pAbout").value.trim()
    };
    if (!out.name) {
        note.textContent = "Please write the company name.";
        note.style.color = "#c0392b";
        return;
    }
    if (out.email && !IH.validEmail(out.email)) {
        note.textContent = "That email does not look right.";
        note.style.color = "#c0392b";
        return;
    }
    if (out.founded && !/^\d{4}$/.test(out.founded)) {
        note.textContent = "The founding year should be 4 digits, like 2015.";
        note.style.color = "#c0392b";
        return;
    }
    if (out.website && !/^https?:\/\/|^www\./i.test(out.website)) {
        note.textContent = "The website should start with http:// or https://";
        note.style.color = "#c0392b";
        return;
    }
    saveProfile(out);
    paintPreview(out);
    note.textContent = "Saved.";
    note.style.color = "";
    document.querySelectorAll(".company-user strong").forEach(function (el) { el.textContent = out.name; });
    setTimeout(function () { note.textContent = ""; }, 2500);
});
