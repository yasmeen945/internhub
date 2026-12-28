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


const darkModeBtn = document.getElementById("darkModeBtn");

if (localStorage.getItem("darkMode") === "on") {
    document.body.classList.add("dark");
}

darkModeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("darkMode", "on");
    } else {
        localStorage.setItem("darkMode", "off");
    }

});


/* ===== Companies data ===== */
const COMPANIES = [

    { name: "Microsoft", sector: "Software", location: "Cairo", internships: 6, status: "Active", logo: "microsoft.png" },
    { name: "Google", sector: "Technology", location: "Remote", internships: 5, status: "Active", logo: "google.png" },
    { name: "Amazon", sector: "E-commerce", location: "Cairo", internships: 6, status: "Active", logo: "amazon.png" },
    { name: "Oracle", sector: "Software", location: "Cairo", internships: 6, status: "Active", logo: "oracle.png" },
    { name: "Adobe", sector: "Software", location: "Remote", internships: 6, status: "Active", logo: "adobe.png" },
    { name: "IBM", sector: "Technology", location: "Cairo", internships: 6, status: "Active", logo: "ibm.png" },
    { name: "Meta", sector: "Technology", location: "Remote", internships: 5, status: "Active", logo: "meta.png" },
    { name: "Vodafone", sector: "Telecom", location: "Giza", internships: 6, status: "Active", logo: "Vodafone.png" },
    { name: "Valeo", sector: "Automotive", location: "Giza", internships: 6, status: "Suspended", logo: "Valeo.png" },
    { name: "PwC", sector: "Consulting", location: "Cairo", internships: 5, status: "Active", logo: "PwC.png" },
    { name: "Accenture", sector: "Consulting", location: "Remote", internships: 6, status: "Active", logo: "Accenture.png" },
    { name: "TechNova", sector: "Software", location: "Cairo", internships: 1, status: "Active", logo: "" },
    { name: "DesignHub", sector: "Design", location: "Cairo", internships: 1, status: "Active", logo: "" },
    { name: "DevWave", sector: "Software", location: "Remote", internships: 1, status: "Active", logo: "" },
    { name: "CodeCraft", sector: "Software", location: "Cairo", internships: 1, status: "Pending", logo: "" }

];


let currentCompany = null;

const body = document.getElementById("companiesBody");
const searchInput = document.getElementById("searchInput");
const sectorFilter = document.getElementById("sectorFilter");
const statusFilter = document.getElementById("statusFilter");
const exportBtn = document.getElementById("exportBtn");
const tableNote = document.getElementById("tableNote");

const statTotal = document.getElementById("statTotal");
const statActive = document.getElementById("statActive");
const statPending = document.getElementById("statPending");
const statSuspended = document.getElementById("statSuspended");

const modal = document.getElementById("companyModal");
const modalName = document.getElementById("modalName");
const modalSector = document.getElementById("modalSector");
const modalLocation = document.getElementById("modalLocation");
const modalInternships = document.getElementById("modalInternships");
const modalStatus = document.getElementById("modalStatus");
const modalToggle = document.getElementById("modalToggle");
const modalClose = document.getElementById("modalClose");


function statusClass(status) {
    if (status === "Active") { return "status active-status"; }
    if (status === "Pending") { return "status pending-status"; }
    return "status suspended-status";
}


function filteredCompanies() {

    const term = searchInput.value.trim().toLowerCase();
    const sector = sectorFilter.value;
    const status = statusFilter.value;

    return COMPANIES.filter(function (item) {

        const matchesTerm = term === "" || item.name.toLowerCase().indexOf(term) > -1;
        const matchesSector = sector === "all" || item.sector === sector;
        const matchesStatus = status === "all" || item.status === status;

        return matchesTerm && matchesSector && matchesStatus;

    });

}


function renderStats() {

    let active = 0, pending = 0, suspended = 0;

    COMPANIES.forEach(function (item) {
        if (item.status === "Active") { active++; }
        else if (item.status === "Pending") { pending++; }
        else { suspended++; }
    });

    statTotal.textContent = COMPANIES.length;
    statActive.textContent = active;
    statPending.textContent = pending;
    statSuspended.textContent = suspended;

}


function render() {

    const list = filteredCompanies();

    body.innerHTML = "";

    if (list.length === 0) {

        const row = document.createElement("tr");
        row.className = "empty-row";
        row.innerHTML = "<td colspan=\"6\">No companies match your search.</td>";
        body.appendChild(row);
        tableNote.textContent = "Showing 0 of " + COMPANIES.length + " companies";
        return;

    }

    list.forEach(function (item) {

        const row = document.createElement("tr");

        const company = document.createElement("td");
        const wrap = document.createElement("div");
        wrap.className = "co-cell";

        if (item.logo) {
            const img = document.createElement("img");
            img.className = "co-logo";
            img.src = item.logo;
            img.alt = item.name;
            wrap.appendChild(img);
        } else {
            const avatar = document.createElement("div");
            avatar.className = "co-avatar";
            avatar.textContent = item.name.charAt(0).toUpperCase();
            wrap.appendChild(avatar);
        }

        const name = document.createElement("strong");
        name.textContent = item.name;
        wrap.appendChild(name);

        company.appendChild(wrap);

        const sector = document.createElement("td");
        sector.textContent = item.sector;

        const location = document.createElement("td");
        location.textContent = item.location;

        const internships = document.createElement("td");
        internships.textContent = item.internships;

        const status = document.createElement("td");
        const badge = document.createElement("span");
        badge.className = statusClass(item.status);
        badge.textContent = item.status;
        status.appendChild(badge);

        const actions = document.createElement("td");
        const actionsBox = document.createElement("div");
        actionsBox.className = "row-actions";

        const viewBtn = document.createElement("button");
        viewBtn.className = "action-btn btn-view";
        viewBtn.textContent = "View";
        viewBtn.addEventListener("click", function () {
            openModal(item);
        });
        actionsBox.appendChild(viewBtn);

        if (item.status === "Suspended") {

            const activateBtn = document.createElement("button");
            activateBtn.className = "action-btn btn-activate";
            activateBtn.textContent = "Activate";
            activateBtn.addEventListener("click", function () {
                setStatus(item, "Active");
            });
            actionsBox.appendChild(activateBtn);

        } else {

            const suspendBtn = document.createElement("button");
            suspendBtn.className = "action-btn btn-suspend";
            suspendBtn.textContent = item.status === "Pending" ? "Reject" : "Suspend";
            suspendBtn.addEventListener("click", function () {
                setStatus(item, "Suspended");
            });
            actionsBox.appendChild(suspendBtn);

        }

        actions.appendChild(actionsBox);

        row.appendChild(company);
        row.appendChild(sector);
        row.appendChild(location);
        row.appendChild(internships);
        row.appendChild(status);
        row.appendChild(actions);

        body.appendChild(row);

    });

    tableNote.textContent = "Showing " + list.length + " of " + COMPANIES.length + " companies";

}


function setStatus(item, status) {

    item.status = status;
    renderStats();
    render();

    if (currentCompany === item) {
        fillModal(item);
    }

}


function fillModal(item) {

    modalName.textContent = item.name;
    modalSector.textContent = item.sector;
    modalLocation.textContent = item.location;
    modalInternships.textContent = item.internships;
    modalStatus.textContent = item.status;

    if (item.status === "Suspended") {
        modalToggle.textContent = "Activate company";
        modalToggle.className = "modal-btn approve";
    } else if (item.status === "Pending") {
        modalToggle.textContent = "Reject company";
        modalToggle.className = "modal-btn reject";
    } else {
        modalToggle.textContent = "Suspend company";
        modalToggle.className = "modal-btn reject";
    }

}


function openModal(item) {
    currentCompany = item;
    fillModal(item);
    modal.classList.add("open");
}


function closeModal() {
    modal.classList.remove("open");
    currentCompany = null;
}


modalToggle.addEventListener("click", function () {

    if (!currentCompany) { return; }

    if (currentCompany.status === "Suspended") {
        setStatus(currentCompany, "Active");
    } else {
        setStatus(currentCompany, "Suspended");
    }

});

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", function (event) {
    if (event.target === modal) { closeModal(); }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") { closeModal(); }
});


searchInput.addEventListener("input", render);
sectorFilter.addEventListener("change", render);
statusFilter.addEventListener("change", render);


exportBtn.addEventListener("click", function () {

    const list = filteredCompanies();

    let csv = "Company,Sector,Location,Internships,Status\n";

    list.forEach(function (item) {
        csv += [item.name, item.sector, item.location, item.internships, item.status]
            .map(function (value) { return '"' + String(value).replace(/"/g, '""') + '"'; })
            .join(",") + "\n";
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "internhub-companies.csv";
    link.click();

    URL.revokeObjectURL(url);

});


renderStats();
render();

IH.requireRole("admin");
