// Company dashboard: posting, applicant/internship details, chart by month, rating tasks.
// Dark mode, logout and the header name come from company common.js.

const APPLICANTS = {
    "Ahmed Mohamed": { field: "Frontend Intern", level: "Intermediate", date: "May 12", status: "New", skills: "HTML, CSS, JavaScript, React", score: "4.5 / 5" },
    "Sara Ali": { field: "UI/UX Intern", level: "Beginner", date: "May 14", status: "New", skills: "Figma, Wireframing, User research", score: "4.2 / 5" },
    "Omar Hassan": { field: "Backend Intern", level: "Intermediate", date: "May 16", status: "New", skills: "Node.js, SQL, REST APIs", score: "4.6 / 5" }
};

const DETAILS = {
    "Frontend Developer Intern": { field: "Technology", applicants: "42", status: "Active", deadline: "June 15", skills: "HTML, CSS, JavaScript, React", description: "Build and maintain the company's web pages, work closely with the design team, and turn mockups into responsive interfaces." },
    "UI/UX Design Intern": { field: "Design", applicants: "31", status: "Active", deadline: "June 20", skills: "Figma, UX Research, Prototyping", description: "Research how students use the platform, design user flows, and prepare clickable prototypes for the development team." },
    "Backend Developer Intern": { field: "Technology", applicants: "27", status: "Active", deadline: "June 25", skills: "Node.js, SQL, REST APIs", description: "Work on the server side of the platform: database design, API endpoints, and connecting the frontend to real data." }
};

// ===== Applications chart per month =====
const CHART = {
    "January": [16, 24, 12, 30, 20],
    "February": [20, 14, 28, 22, 34],
    "March": [30, 22, 40, 16, 36],
    "April": [22, 14, 34, 20, 44],
    "May": [12, 30, 18, 48, 26],
    "June": [26, 18, 32, 24, 38],
    "July": [14, 20, 26, 18, 30],
    "August": [18, 28, 16, 34, 22],
    "September": [24, 16, 30, 20, 36],
    "October": [20, 26, 14, 32, 24],
    "November": [28, 18, 34, 22, 40],
    "December": [16, 22, 30, 18, 28]
};

const chartMonth = document.getElementById("chartMonth");
const chartSub = document.getElementById("chartSub");
const chartLabels = document.getElementById("chartLabels");

function paintChart() {
    const month = chartMonth ? chartMonth.value : "May";
    const values = CHART[month] || CHART["May"];

    document.querySelectorAll(".chart-line span").forEach(function (dot, i) {
        dot.style.marginBottom = values[i] + "px";
    });

    if (chartSub) { chartSub.textContent = "Applications received in " + month; }

    if (chartLabels) {
        const days = ["1", "8", "15", "22", "29"];
        chartLabels.innerHTML = "";
        days.forEach(function (day) {
            const span = document.createElement("span");
            span.textContent = month.slice(0, 3) + " " + day;
            chartLabels.appendChild(span);
        });
    }
}
if (chartMonth) { chartMonth.addEventListener("change", paintChart); }
paintChart();

// ===== Post internship / task =====
const modal = document.getElementById("postModal");
const postForm2 = document.getElementById("postForm");
let postType = "internship";

function loadPosted() { return ihPosted(); }

function cell(row, text) { const td = document.createElement("td"); td.textContent = text; row.appendChild(td); return td; }
function titleCell(row, title, field) {
    const td = document.createElement("td");
    const strong = document.createElement("strong"); strong.textContent = title;
    const small = document.createElement("small"); small.textContent = field;
    td.appendChild(strong); td.appendChild(small); row.appendChild(td);
}
function statusCell(row, text) {
    const td = document.createElement("td");
    const span = document.createElement("span"); span.className = "status pending-status"; span.textContent = text;
    td.appendChild(span); row.appendChild(td);
}
function addRow(item) {
    const row = document.createElement("tr");
    if (item.type === "internship") {
        titleCell(row, item.title, item.field);
        cell(row, "0");
        statusCell(row, "Pending Approval");
        cell(row, item.deadline || "-");
        const td = document.createElement("td");
        const b = document.createElement("button"); b.className = "details-btn"; b.textContent = "Details";
        b.addEventListener("click", function () { openDetails(row); });
        td.appendChild(b); row.appendChild(td);
        row._item = item;
        document.getElementById("internshipsBody").prepend(row);
    } else {
        titleCell(row, item.title, item.field);
        cell(row, item.level);
        statusCell(row, "Pending Approval");
        cell(row, item.date);
        const tdAction = document.createElement("td");
        const del = document.createElement("button");
        del.className = "ghost-btn";
        del.textContent = "Delete";
        del.addEventListener("click", function () {
            if (!confirm('Delete "' + item.title + '"?')) { return; }
            const all = ihPosted();
            const pos = all.findIndex(function (i) {
                return i.type === "task" && i.title === item.title && i.date === item.date;
            });
            if (pos > -1) { all.splice(pos, 1); ihSavePosted(all); }
            row.remove();
        });
        tdAction.appendChild(del);
        row.appendChild(tdAction);
        document.getElementById("tasksBody").prepend(row);
    }
}

function openModal(type) {
    postType = type;
    document.getElementById("modalTitle").textContent = type === "task" ? "Post Task" : "Post Internship";
    document.getElementById("levelLabel").hidden = type !== "task";
    document.getElementById("deadlineLabel").hidden = type === "task";
    document.getElementById("modalError").textContent = "";
    postForm2.reset();
    modal.hidden = false;
}
function closeModal() { modal.hidden = true; }

document.querySelectorAll(".post-btn[data-type]").forEach(function (btn) {
    btn.addEventListener("click", function () { openModal(btn.getAttribute("data-type")); });
});
if (document.getElementById("cancelPost")) {
    document.getElementById("cancelPost").addEventListener("click", closeModal);
}
if (modal) {
    modal.addEventListener("click", function (e) { if (e.target === modal) { closeModal(); } });
}

if (postForm2) {
    postForm2.addEventListener("submit", function (event) {
        event.preventDefault();
        const title = document.getElementById("itemTitle").value.trim();
        if (title.length < 3) { document.getElementById("modalError").textContent = "Please enter a title."; return; }
        const item = {
            type: postType, title: title,
            field: document.getElementById("itemField").value,
            level: document.getElementById("itemLevel").value,
            deadline: document.getElementById("itemDeadline").value,
            date: new Date().toLocaleDateString("en-GB")
        };
        const list = loadPosted(); list.push(item); ihSavePosted(list);
        addRow(item);
        closeModal();
    });
}
// empty state so the My Posted Tasks table never looks broken
const postedTasksNow = loadPosted().filter(function (i) { return i.type === "task"; });
if (!postedTasksNow.length && document.getElementById("tasksBody")) {
    const emptyTr = document.createElement("tr");
    emptyTr.className = "empty-row";
    const emptyTd = document.createElement("td");
    emptyTd.colSpan = 5;
    emptyTd.textContent = "No tasks posted yet. Use + Post Task above.";
    emptyTr.appendChild(emptyTd);
    document.getElementById("tasksBody").appendChild(emptyTr);
}
loadPosted().forEach(addRow);

// ===== Applicant details =====
const applicantModal = document.getElementById("applicantModal");
let currentApplicant = null;

document.querySelectorAll(".applicant").forEach(function (block) {
    const nameEl = block.querySelector(".applicant-info strong");
    const btn = block.querySelector(".view-btn");
    if (!nameEl || !btn) { return; }
    const name = nameEl.textContent.trim();
    btn.addEventListener("click", function () {
        const info = APPLICANTS[name] || {};
        const statuses = ihApplicantStatuses();
        currentApplicant = name;
        document.getElementById("apTitle").textContent = name;
        document.getElementById("apSub").textContent = info.field || (block.querySelector(".applicant-info span") || {}).textContent || "-";
        document.getElementById("apLevel").textContent = info.level || "-";
        document.getElementById("apDate").textContent = info.date || "-";
        document.getElementById("apStatus").textContent = statuses[name] || info.status || "New";
        document.getElementById("apSkills").textContent = info.skills || "-";
        document.getElementById("apScore").textContent = info.score || "-";
        applicantModal.hidden = false;
    });
});

function closeApplicant() { if (applicantModal) { applicantModal.hidden = true; } }
if (document.getElementById("closeApplicant")) {
    document.getElementById("closeApplicant").addEventListener("click", closeApplicant);
}
if (applicantModal) {
    applicantModal.addEventListener("click", function (e) { if (e.target === applicantModal) { closeApplicant(); } });
}
if (document.getElementById("inviteFromModal")) {
    document.getElementById("inviteFromModal").addEventListener("click", function () {
        if (!currentApplicant) { return; }
        ihSetApplicantStatus(currentApplicant, "Invited");
        document.getElementById("apStatus").textContent = "Invited";
        IHUI.toast(currentApplicant + " was invited to the internship.", "ok");
    });
}

// ===== Internship details =====
const detailsModal = document.getElementById("detailsModal");
function openDetails(row) {
    const strong = row.querySelector("td strong");
    const small = row.querySelector("td small");
    const cells = row.querySelectorAll("td");
    const title = strong ? strong.textContent : "Internship";
    const known = DETAILS[title] || {};
    document.getElementById("dTitle").textContent = title;
    document.getElementById("dField").textContent = known.field || (small ? small.textContent : "-");
    document.getElementById("dStatus").textContent = known.status || (cells[2] ? cells[2].textContent.trim() : "-");
    document.getElementById("dApplicants").textContent = known.applicants || (cells[1] ? cells[1].textContent.trim() : "0");
    document.getElementById("dDeadline").textContent = known.deadline || (cells[3] ? cells[3].textContent.trim() : "-");
    document.getElementById("dSkills").textContent = known.skills || (row._item && row._item.skills ? row._item.skills : "-");
    document.getElementById("dDesc").textContent = known.description ||
        (row._item ? "Posted on " + row._item.date + ". Waiting for admin approval before it goes live." : "-");
    detailsModal.hidden = false;
}
document.querySelectorAll(".internships-table .details-btn").forEach(function (btn) {
    btn.addEventListener("click", function () { openDetails(btn.closest("tr")); });
});
function closeDetails() { if (detailsModal) { detailsModal.hidden = true; } }
if (document.getElementById("closeDetails")) {
    document.getElementById("closeDetails").addEventListener("click", closeDetails);
}
if (detailsModal) {
    detailsModal.addEventListener("click", function (e) { if (e.target === detailsModal) { closeDetails(); } });
}

// ===== Rating a task submission =====
const rateModal = document.getElementById("rateModal");
const starRow = document.getElementById("starRow");
let rateValue = 0;
let rateRow = null;

function paintStars() {
    starRow.querySelectorAll(".star").forEach(function (s) {
        s.classList.toggle("on", Number(s.getAttribute("data-v")) <= rateValue);
    });
}
if (starRow) {
    starRow.querySelectorAll(".star").forEach(function (s) {
        s.addEventListener("click", function () {
            rateValue = Number(s.getAttribute("data-v"));
            paintStars();
        });
    });
}

function openRate(row, student, task) {
    rateRow = row;
    rateValue = 0;
    paintStars();
    document.getElementById("rateTitle").textContent = "Rate submission";
    document.getElementById("rateSub").textContent = task + " \u00b7 " + student;
    document.getElementById("rateNote").value = "";
    document.getElementById("rateError").textContent = "";
    rateModal.hidden = false;
}

function wireRateBtn(btn, row) {
    btn.addEventListener("click", function () {
        const cells = row.querySelectorAll("td");
        const task = cells[0] ? cells[0].querySelector("strong").textContent : "Task";
        const student = cells[1] ? cells[1].textContent.trim() : "";
        openRate(row, student, task);
    });
}

function wireInviteBtn(btn, row) {
    btn.addEventListener("click", function () {
        const cells = row.querySelectorAll("td");
        const student = cells[1] ? cells[1].textContent.trim() : "";
        if (!confirm("Invite " + student + " to an internship?")) { return; }
        if (cells[3]) { cells[3].innerHTML = '<span class="status active-status">Invited</span>'; }
        // the invite button turns into a Rate button once the student is invited
        const rateBtn = document.createElement("button");
        rateBtn.className = "rate-btn";
        rateBtn.textContent = "Rate";
        btn.parentNode.replaceChild(rateBtn, btn);
        wireRateBtn(rateBtn, row);
    });
}

document.querySelectorAll(".rate-btn").forEach(function (btn) {
    const row = btn.closest("tr");
    if (!row) { return; }
    if (/invite/i.test(btn.textContent)) { wireInviteBtn(btn, row); }
    else { wireRateBtn(btn, row); }
});

if (document.getElementById("cancelRate")) {
    document.getElementById("cancelRate").addEventListener("click", function () { rateModal.hidden = true; });
}
if (rateModal) {
    rateModal.addEventListener("click", function (e) { if (e.target === rateModal) { rateModal.hidden = true; } });
}
if (document.getElementById("rateForm")) {
    document.getElementById("rateForm").addEventListener("submit", function (event) {
        event.preventDefault();
        if (!rateValue) { document.getElementById("rateError").textContent = "Pick a score from 1 to 5."; return; }
        const student = rateRow.querySelectorAll("td")[1].textContent.trim();
        const note = document.getElementById("rateNote").value.trim();
        ihSetTaskRating(student, rateValue, note);
        rateRow.querySelectorAll("td")[3].innerHTML = '<span class="status active-status">Rated ' + rateValue.toFixed(1) + "</span>";
        rateModal.hidden = true;
    });
}

// header name handled in company common.js
