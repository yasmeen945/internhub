// Company applicants page.
const APPLICANTS = [
    { name: "Ahmed Mohamed", field: "Frontend Developer Intern", level: "Intermediate", date: "May 12", status: "New", skills: "HTML, CSS, JavaScript, React", score: "4.5 / 5" },
    { name: "Sara Ali", field: "UI/UX Design Intern", level: "Beginner", date: "May 14", status: "New", skills: "Figma, Wireframing, User research", score: "4.2 / 5" },
    { name: "Omar Hassan", field: "Backend Developer Intern", level: "Intermediate", date: "May 16", status: "New", skills: "Node.js, SQL, REST APIs", score: "4.6 / 5" },
    { name: "Mariam Adel", field: "Frontend Developer Intern", level: "Advanced", date: "May 18", status: "Shortlisted", skills: "JavaScript, Vue, Accessibility", score: "4.8 / 5" },
    { name: "Youssef Tarek", field: "Backend Developer Intern", level: "Intermediate", date: "May 19", status: "New", skills: "Java, Spring, MySQL", score: "4.0 / 5" },
    { name: "Nour Ibrahim", field: "UI/UX Design Intern", level: "Advanced", date: "May 20", status: "Hired", skills: "Figma, Design systems, Prototyping", score: "4.9 / 5" },
    { name: "Khaled Samir", field: "Digital Marketing Intern", level: "Beginner", date: "May 22", status: "New", skills: "Content writing, Canva", score: "3.8 / 5" },
    { name: "Hana Mostafa", field: "Data Analysis Intern", level: "Intermediate", date: "May 24", status: "Shortlisted", skills: "Excel, SQL, Power BI", score: "4.4 / 5" }
];

const tbody = document.getElementById("applicantsBody");
const countTag = document.getElementById("applicantCount");
let filter = "All";

function pillClass(status) {
    if (status === "Shortlisted") { return "shortlist"; }
    if (status === "Hired") { return "hired"; }
    if (status === "Invited") { return "invited"; }
    return "new";
}

function currentStatus(a) {
    const saved = ihApplicantStatuses();
    return saved[a.name] || a.status;
}

function render() {
    const saved = ihApplicantStatuses();
    const rows = APPLICANTS.filter(function (a) {
        return filter === "All" || (saved[a.name] || a.status) === filter;
    });
    tbody.innerHTML = "";
    if (!rows.length) {
        const tr = document.createElement("tr");
        tr.className = "empty-row";
        tr.innerHTML = '<td colspan="6">No applicants in this list yet.</td>';
        tbody.appendChild(tr);
    }
    rows.forEach(function (a) {
        const status = saved[a.name] || a.status;
        const tr = document.createElement("tr");

        const tdName = document.createElement("td");
        tdName.innerHTML = '<div class="person"><div class="avatar">' +
            a.name.split(" ").map(function (w) { return w[0]; }).join("") +
            '</div><div class="person-info"><strong></strong><span></span></div></div>';
        tdName.querySelector("strong").textContent = a.name;
        tdName.querySelector("span").textContent = a.skills.split(",")[0];
        tr.appendChild(tdName);

        [a.field, a.level, a.date].forEach(function (text) {
            const td = document.createElement("td");
            td.textContent = text;
            tr.appendChild(td);
        });

        const tdStatus = document.createElement("td");
        const pill = document.createElement("span");
        pill.className = "pill " + pillClass(status);
        pill.textContent = status;
        tdStatus.appendChild(pill);
        tr.appendChild(tdStatus);

        const tdAction = document.createElement("td");
        const group = document.createElement("div");
        group.className = "action-group";
        const viewBtn = document.createElement("button");
        viewBtn.className = "ghost-btn";
        viewBtn.textContent = "View";
        const inviteBtn = document.createElement("button");
        inviteBtn.className = "invite-btn";
        inviteBtn.textContent = "Invite";
        group.appendChild(viewBtn);
        group.appendChild(inviteBtn);
        tdAction.appendChild(group);
        tr.appendChild(tdAction);

        viewBtn.addEventListener("click", function () { openApplicant(a); });
        inviteBtn.addEventListener("click", function () { invite(a.name); });

        tbody.appendChild(tr);
    });
    if (countTag) { countTag.textContent = rows.length; }
}

// ---- filters ----
document.querySelectorAll(".filter-chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
        document.querySelectorAll(".filter-chip").forEach(function (c) { c.classList.remove("active"); });
        chip.classList.add("active");
        filter = chip.getAttribute("data-filter");
        render();
    });
});

// ---- modal ----
const applicantModal = document.getElementById("applicantModal");
let current = null;

function openApplicant(a) {
    current = a;
    document.getElementById("apTitle").textContent = a.name;
    document.getElementById("apSub").textContent = a.field;
    document.getElementById("apLevel").textContent = a.level;
    document.getElementById("apDate").textContent = a.date;
    document.getElementById("apStatus").textContent = currentStatus(a);
    document.getElementById("apSkills").textContent = a.skills;
    document.getElementById("apScore").textContent = a.score;
    applicantModal.hidden = false;
}

function invite(name) {
    if (!confirm("Invite " + name + " to an internship?")) { return; }
    ihSetApplicantStatus(name, "Invited");
    render();
    if (current && current.name === name) {
        document.getElementById("apStatus").textContent = "Invited";
    }
}

document.getElementById("closeApplicant").addEventListener("click", function () { applicantModal.hidden = true; });
applicantModal.addEventListener("click", function (e) { if (e.target === applicantModal) { applicantModal.hidden = true; } });
document.getElementById("inviteBtn").addEventListener("click", function () { if (current) { invite(current.name); } });
document.getElementById("shortlistBtn").addEventListener("click", function () {
    if (!current) { return; }
    ihSetApplicantStatus(current.name, "Shortlisted");
    document.getElementById("apStatus").textContent = "Shortlisted";
    render();
});

render();
