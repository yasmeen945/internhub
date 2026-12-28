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


/* ===== Reports data ===== */
const REPORTS = [

    {
        id: 1,
        ico: "💼",
        title: "Internship Report",
        target: "TechNova internship",
        type: "Internship",
        reason: "Fake internship, the company never answers students.",
        reporter: "Mohamed Ali",
        date: "Aug 18, 2026",
        status: "Open"
    },

    {
        id: 2,
        ico: "🏢",
        title: "Company Report",
        target: "Unknown company",
        type: "Company",
        reason: "Company asks students to pay a fee before applying.",
        reporter: "Sarah Ahmed",
        date: "Aug 17, 2026",
        status: "Open"
    },

    {
        id: 3,
        ico: "💼",
        title: "Internship Report",
        target: "Web Developer Intern",
        type: "Internship",
        reason: "The salary written in the post is not what the company offers.",
        reporter: "Youssef Kamal",
        date: "Aug 16, 2026",
        status: "Open"
    },

    {
        id: 4,
        ico: "📝",
        title: "Task Report",
        target: "Build a Landing Page · TechNova",
        type: "Task",
        reason: "The task is copied from another website.",
        reporter: "Nour Hassan",
        date: "Aug 15, 2026",
        status: "Open"
    },

    {
        id: 5,
        ico: "🏢",
        title: "Company Report",
        target: "DevWave",
        type: "Company",
        reason: "Duplicate company account for the same company.",
        reporter: "Omar Tarek",
        date: "Aug 12, 2026",
        status: "Resolved"
    },

    {
        id: 6,
        ico: "💼",
        title: "Internship Report",
        target: "Data Analyst Intern · PwC",
        type: "Internship",
        reason: "The location is listed wrong, it is on-site not remote.",
        reporter: "Mariam Adel",
        date: "Aug 10, 2026",
        status: "Resolved"
    },

    {
        id: 7,
        ico: "👤",
        title: "User Report",
        target: "khaled@email.com",
        type: "User",
        reason: "Fake student profile with wrong skills.",
        reporter: "Habiba Samir",
        date: "Aug 8, 2026",
        status: "Resolved"
    },

    {
        id: 8,
        ico: "📝",
        title: "Task Report",
        target: "Design a Mobile Login Screen · DesignHub",
        type: "Task",
        reason: "The task is too vague, students cannot submit it.",
        reporter: "Ali Mostafa",
        date: "Aug 5, 2026",
        status: "Dismissed"
    }

];


let currentReport = null;

const body = document.getElementById("reportsBody");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const typeFilter = document.getElementById("typeFilter");
const tableNote = document.getElementById("tableNote");

const statTotal = document.getElementById("statTotal");
const statOpen = document.getElementById("statOpen");
const statResolved = document.getElementById("statResolved");
const statDismissed = document.getElementById("statDismissed");

const modal = document.getElementById("reportModal");
const modalTitle = document.getElementById("modalTitle");
const modalTarget = document.getElementById("modalTarget");
const modalType = document.getElementById("modalType");
const modalReason = document.getElementById("modalReason");
const modalReporter = document.getElementById("modalReporter");
const modalDate = document.getElementById("modalDate");
const modalStatus = document.getElementById("modalStatus");
const modalActions = document.getElementById("modalActions");
const modalResolve = document.getElementById("modalResolve");
const modalDismiss = document.getElementById("modalDismiss");
const modalClose = document.getElementById("modalClose");


function statusClass(status) {
    if (status === "Open") { return "status open-status"; }
    if (status === "Resolved") { return "status resolved-status"; }
    return "status dismissed-status";
}


function filteredReports() {

    const term = searchInput.value.trim().toLowerCase();
    const status = statusFilter.value;
    const type = typeFilter.value;

    return REPORTS.filter(function (item) {

        const matchesTerm = term === "" ||
            item.target.toLowerCase().indexOf(term) > -1 ||
            item.reporter.toLowerCase().indexOf(term) > -1 ||
            item.reason.toLowerCase().indexOf(term) > -1;

        const matchesStatus = status === "all" || item.status === status;
        const matchesType = type === "all" || item.type === type;

        return matchesTerm && matchesStatus && matchesType;

    });

}


function renderStats() {

    let open = 0, resolved = 0, dismissed = 0;

    REPORTS.forEach(function (item) {
        if (item.status === "Open") { open++; }
        else if (item.status === "Resolved") { resolved++; }
        else { dismissed++; }
    });

    statTotal.textContent = REPORTS.length;
    statOpen.textContent = open;
    statResolved.textContent = resolved;
    statDismissed.textContent = dismissed;

}


function render() {

    const list = filteredReports();

    body.innerHTML = "";

    if (list.length === 0) {

        const row = document.createElement("tr");
        row.className = "empty-row";
        row.innerHTML = "<td colspan=\"7\">No reports match your search.</td>";
        body.appendChild(row);
        tableNote.textContent = "Showing 0 of " + REPORTS.length + " reports";
        return;

    }

    list.forEach(function (item) {

        const row = document.createElement("tr");

        const report = document.createElement("td");
        const wrap = document.createElement("div");
        wrap.className = "report-target";

        const dot = document.createElement("div");
        dot.className = "report-dot";
        dot.textContent = item.ico;

        const name = document.createElement("strong");
        name.textContent = item.title;

        wrap.appendChild(dot);
        wrap.appendChild(name);
        report.appendChild(wrap);

        const target = document.createElement("td");
        target.textContent = item.target;

        const type = document.createElement("td");
        type.textContent = item.type;

        const reporter = document.createElement("td");
        reporter.textContent = item.reporter;

        const date = document.createElement("td");
        date.textContent = item.date;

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

        if (item.status === "Open") {

            const resolveBtn = document.createElement("button");
            resolveBtn.className = "action-btn btn-activate";
            resolveBtn.textContent = "Resolve";
            resolveBtn.addEventListener("click", function () {
                setStatus(item, "Resolved");
            });
            actionsBox.appendChild(resolveBtn);

            const dismissBtn = document.createElement("button");
            dismissBtn.className = "action-btn btn-suspend";
            dismissBtn.textContent = "Dismiss";
            dismissBtn.addEventListener("click", function () {
                setStatus(item, "Dismissed");
            });
            actionsBox.appendChild(dismissBtn);

        }

        actions.appendChild(actionsBox);

        row.appendChild(report);
        row.appendChild(target);
        row.appendChild(type);
        row.appendChild(reporter);
        row.appendChild(date);
        row.appendChild(status);
        row.appendChild(actions);

        body.appendChild(row);

    });

    tableNote.textContent = "Showing " + list.length + " of " + REPORTS.length + " reports";

}


function setStatus(item, status) {

    item.status = status;
    renderStats();
    render();

    if (currentReport === item) {
        fillModal(item);
    }

}


function fillModal(item) {

    modalTitle.textContent = item.title;
    modalTarget.textContent = item.target;
    modalType.textContent = item.type;
    modalReason.textContent = item.reason;
    modalReporter.textContent = item.reporter;
    modalDate.textContent = item.date;
    modalStatus.textContent = item.status;

    modalActions.style.display = item.status === "Open" ? "flex" : "none";

}


function openModal(item) {
    currentReport = item;
    fillModal(item);
    modal.classList.add("open");
}


function closeModal() {
    modal.classList.remove("open");
    currentReport = null;
}


modalResolve.addEventListener("click", function () {
    if (currentReport) { setStatus(currentReport, "Resolved"); }
});

modalDismiss.addEventListener("click", function () {
    if (currentReport) { setStatus(currentReport, "Dismissed"); }
});

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", function (event) {
    if (event.target === modal) { closeModal(); }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") { closeModal(); }
});


searchInput.addEventListener("input", render);
statusFilter.addEventListener("change", render);
typeFilter.addEventListener("change", render);


renderStats();
render();

IH.requireRole("admin");
