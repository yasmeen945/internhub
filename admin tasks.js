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


/* ===== Tasks data ===== */
const TASKS = [

    { company: "TechNova", title: "Build a Landing Page", difficulty: "Intermediate", months: 1, submissions: 0, status: "Pending" },
    { company: "DesignHub", title: "Design a Mobile Login Screen", difficulty: "Beginner", months: 1, submissions: 0, status: "Pending" },
    { company: "DevWave", title: "Create a REST API with Node.js", difficulty: "Intermediate", months: 2, submissions: 0, status: "Pending" },
    { company: "CodeCraft", title: "Build a Portfolio Website", difficulty: "Beginner", months: 1, submissions: 0, status: "Pending" },

    { company: "TechNova", title: "Fix a React Login Bug", difficulty: "Intermediate", months: 1, submissions: 4, status: "Approved" },
    { company: "DesignHub", title: "Design a Dashboard UI", difficulty: "Advanced", months: 2, submissions: 3, status: "Approved" },
    { company: "CodeCraft", title: "Write Unit Tests for a Calculator", difficulty: "Beginner", months: 1, submissions: 6, status: "Approved" },
    { company: "DevWave", title: "Build a To-Do App with JavaScript", difficulty: "Beginner", months: 1, submissions: 5, status: "Approved" },
    { company: "TechNova", title: "Create a Responsive Pricing Page", difficulty: "Beginner", months: 1, submissions: 2, status: "Approved" },
    { company: "DevWave", title: "Database Design for a Clinic System", difficulty: "Advanced", months: 3, submissions: 1, status: "Approved" },
    { company: "CodeCraft", title: "Build a Weather App with an API", difficulty: "Intermediate", months: 1, submissions: 3, status: "Approved" },

    { company: "DesignHub", title: "Migrate a Site to a New Theme", difficulty: "Advanced", months: 3, submissions: 0, status: "Rejected" }

];


let currentTask = null;

const body = document.getElementById("tasksBody");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const difficultyFilter = document.getElementById("difficultyFilter");
const exportBtn = document.getElementById("exportBtn");
const tableNote = document.getElementById("tableNote");

const statTotal = document.getElementById("statTotal");
const statPending = document.getElementById("statPending");
const statApproved = document.getElementById("statApproved");
const statRejected = document.getElementById("statRejected");

const modal = document.getElementById("taskModal");
const modalTitle = document.getElementById("modalTitle");
const modalCompany = document.getElementById("modalCompany");
const modalDifficulty = document.getElementById("modalDifficulty");
const modalDuration = document.getElementById("modalDuration");
const modalSubmissions = document.getElementById("modalSubmissions");
const modalStatus = document.getElementById("modalStatus");
const modalActions = document.getElementById("modalActions");
const modalApprove = document.getElementById("modalApprove");
const modalReject = document.getElementById("modalReject");
const modalClose = document.getElementById("modalClose");


function statusClass(status) {
    if (status === "Pending") { return "status pending"; }
    if (status === "Approved") { return "status approved-status"; }
    return "status rejected-status";
}


function difficultyClass(level) {
    if (level === "Beginner") { return "skill-badge skill-beginner"; }
    if (level === "Intermediate") { return "skill-badge skill-intermediate"; }
    return "skill-badge skill-advanced";
}


function filteredTasks() {

    const term = searchInput.value.trim().toLowerCase();
    const status = statusFilter.value;
    const difficulty = difficultyFilter.value;

    return TASKS.filter(function (item) {

        const matchesTerm = term === "" ||
            item.company.toLowerCase().indexOf(term) > -1 ||
            item.title.toLowerCase().indexOf(term) > -1;

        const matchesStatus = status === "all" || item.status === status;
        const matchesDifficulty = difficulty === "all" || item.difficulty === difficulty;

        return matchesTerm && matchesStatus && matchesDifficulty;

    });

}


function renderStats() {

    let pending = 0, approved = 0, rejected = 0;

    TASKS.forEach(function (item) {
        if (item.status === "Pending") { pending++; }
        else if (item.status === "Approved") { approved++; }
        else { rejected++; }
    });

    statTotal.textContent = TASKS.length;
    statPending.textContent = pending;
    statApproved.textContent = approved;
    statRejected.textContent = rejected;

}


function render() {

    const list = filteredTasks();

    body.innerHTML = "";

    if (list.length === 0) {

        const row = document.createElement("tr");
        row.className = "empty-row";
        row.innerHTML = "<td colspan=\"6\">No tasks match your search.</td>";
        body.appendChild(row);
        tableNote.textContent = "Showing 0 of " + TASKS.length + " tasks";
        return;

    }

    list.forEach(function (item) {

        const row = document.createElement("tr");

        const company = document.createElement("td");
        company.innerHTML = "<strong>" + item.company + "</strong>";

        const title = document.createElement("td");
        title.className = "task-name";
        title.textContent = item.title;

        const difficulty = document.createElement("td");
        const diffBadge = document.createElement("span");
        diffBadge.className = difficultyClass(item.difficulty);
        diffBadge.textContent = item.difficulty;
        difficulty.appendChild(diffBadge);

        const submissions = document.createElement("td");
        submissions.textContent = item.submissions;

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

        if (item.status === "Pending") {

            const approveBtn = document.createElement("button");
            approveBtn.className = "action-btn btn-activate";
            approveBtn.textContent = "Approve";
            approveBtn.addEventListener("click", function () {
                setStatus(item, "Approved");
            });
            actionsBox.appendChild(approveBtn);

            const rejectBtn = document.createElement("button");
            rejectBtn.className = "action-btn btn-suspend";
            rejectBtn.textContent = "Reject";
            rejectBtn.addEventListener("click", function () {
                setStatus(item, "Rejected");
            });
            actionsBox.appendChild(rejectBtn);

        }

        actions.appendChild(actionsBox);

        row.appendChild(company);
        row.appendChild(title);
        row.appendChild(difficulty);
        row.appendChild(submissions);
        row.appendChild(status);
        row.appendChild(actions);

        body.appendChild(row);

    });

    tableNote.textContent = "Showing " + list.length + " of " + TASKS.length + " tasks";

}


function setStatus(item, status) {

    item.status = status;
    renderStats();
    render();

    if (currentTask === item) {
        fillModal(item);
    }

}


function fillModal(item) {

    modalTitle.textContent = item.title;
    modalCompany.textContent = item.company;
    modalDifficulty.textContent = item.difficulty;
    modalDuration.textContent = item.months === 1 ? "1 month" : item.months + " months";
    modalSubmissions.textContent = item.submissions;
    modalStatus.textContent = item.status;

    modalActions.style.display = item.status === "Pending" ? "flex" : "none";

}


function openModal(item) {
    currentTask = item;
    fillModal(item);
    modal.classList.add("open");
}


function closeModal() {
    modal.classList.remove("open");
    currentTask = null;
}


modalApprove.addEventListener("click", function () {
    if (currentTask) { setStatus(currentTask, "Approved"); }
});

modalReject.addEventListener("click", function () {
    if (currentTask) { setStatus(currentTask, "Rejected"); }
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
difficultyFilter.addEventListener("change", render);


exportBtn.addEventListener("click", function () {

    const list = filteredTasks();

    let csv = "Company,Task,Difficulty,Duration,Submissions,Status\n";

    list.forEach(function (item) {
        csv += [item.company, item.title, item.difficulty, item.months + " months", item.submissions, item.status]
            .map(function (value) { return '"' + String(value).replace(/"/g, '""') + '"'; })
            .join(",") + "\n";
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "internhub-tasks.csv";
    link.click();

    URL.revokeObjectURL(url);

});


renderStats();
render();

IH.requireRole("admin");
