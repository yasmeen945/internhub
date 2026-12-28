// Company tasks page: task submissions (rate / invite) and the company's posted tasks.
const SUBMISSIONS = [
    { task: "Build a Landing Page", field: "Frontend", student: "Yasmeen", level: "Intermediate", status: "Submitted" },
    { task: "Write SQL Queries", field: "Backend", student: "Omar", level: "Beginner", status: "Rated 4.6" },
    { task: "Redesign a Checkout Screen", field: "UI/UX", student: "Mariam", level: "Advanced", status: "Submitted" },
    { task: "Social Media Campaign Plan", field: "Marketing", student: "Khaled", level: "Beginner", status: "Rated 3.9" }
];

const submissionsBody = document.getElementById("submissionsBody");
const tasksBody = document.getElementById("tasksBody");
const rateModal = document.getElementById("rateModal");
const starRow = document.getElementById("starRow");
let rateValue = 0;
let rateRow = null;

function paintStars() {
    starRow.querySelectorAll(".star").forEach(function (s) {
        s.classList.toggle("on", Number(s.getAttribute("data-v")) <= rateValue);
    });
}
starRow.querySelectorAll(".star").forEach(function (s) {
    s.addEventListener("click", function () {
        rateValue = Number(s.getAttribute("data-v"));
        paintStars();
    });
});

function renderSubmissions() {
    const ratings = ihTaskRatings();
    submissionsBody.innerHTML = "";
    SUBMISSIONS.forEach(function (s) {
        const tr = document.createElement("tr");

        const tdTask = document.createElement("td");
        tdTask.innerHTML = "<strong></strong><small></small>";
        tdTask.querySelector("strong").textContent = s.task;
        tdTask.querySelector("small").textContent = s.field;
        tr.appendChild(tdTask);

        const tdStudent = document.createElement("td");
        tdStudent.textContent = s.student;
        tr.appendChild(tdStudent);

        const tdLevel = document.createElement("td");
        tdLevel.textContent = s.level;
        tr.appendChild(tdLevel);

        const tdStatus = document.createElement("td");
        const pill = document.createElement("span");
        const saved = ratings[s.student];
        const rated = saved && saved.rating;
        pill.className = "status " + (rated ? "active-status" : "pending-status");
        pill.textContent = rated ? "Rated " + saved.rating.toFixed(1) : s.status;
        tdStatus.appendChild(pill);
        tr.appendChild(tdStatus);

        const tdAction = document.createElement("td");
        const group = document.createElement("div");
        group.className = "action-group";
        const rateBtn = document.createElement("button");
        rateBtn.className = "rate-btn";
        rateBtn.textContent = rated ? "Edit rating" : "Rate";
        const inviteBtn = document.createElement("button");
        inviteBtn.className = "ghost-btn";
        inviteBtn.textContent = "Invite to Intern";
        group.appendChild(rateBtn);
        group.appendChild(inviteBtn);
        tdAction.appendChild(group);
        tr.appendChild(tdAction);

        rateBtn.addEventListener("click", function () { openRate(s, tr); });
        inviteBtn.addEventListener("click", function () {
            if (!confirm("Invite " + s.student + " to an internship?")) { return; }
            tdStatus.innerHTML = '<span class="status active-status">Invited</span>';
            // after the invite the only action left is rating
            inviteBtn.remove();
            rateBtn.textContent = "Rate";
        });

        submissionsBody.appendChild(tr);
    });
}

function openRate(submission, row) {
    rateRow = row;
    rateValue = 0;
    paintStars();
    document.getElementById("rateSub").textContent = submission.task + " · " + submission.student;
    document.getElementById("rateNote").value = "";
    document.getElementById("rateError").textContent = "";
    rateModal.hidden = false;
}

document.getElementById("cancelRate").addEventListener("click", function () { rateModal.hidden = true; });
rateModal.addEventListener("click", function (e) { if (e.target === rateModal) { rateModal.hidden = true; } });

document.getElementById("rateForm").addEventListener("submit", function (event) {
    event.preventDefault();
    if (!rateValue) { document.getElementById("rateError").textContent = "Pick a score from 1 to 5."; return; }
    const student = rateRow.querySelectorAll("td")[1].textContent.trim();
    ihSetTaskRating(student, rateValue, document.getElementById("rateNote").value.trim());
    rateModal.hidden = true;
    renderSubmissions();
});

function renderPosted() {
    tasksBody.innerHTML = "";
    const posted = ihPosted().filter(function (i) { return i.type === "task"; });
    if (!posted.length) {
        const tr = document.createElement("tr");
        tr.className = "empty-row";
        tr.innerHTML = '<td colspan="5">No tasks posted yet. Post one from the dashboard.</td>';
        tasksBody.appendChild(tr);
        return;
    }
    posted.forEach(function (item, index) {
        const tr = document.createElement("tr");

        const tdTask = document.createElement("td");
        tdTask.innerHTML = "<strong></strong><small></small>";
        tdTask.querySelector("strong").textContent = item.title;
        tdTask.querySelector("small").textContent = item.field || "-";
        tr.appendChild(tdTask);

        const tdLevel = document.createElement("td");
        tdLevel.textContent = item.level || "-";
        tr.appendChild(tdLevel);

        const tdStatus = document.createElement("td");
        tdStatus.innerHTML = '<span class="status pending-status">Pending Approval</span>';
        tr.appendChild(tdStatus);

        const tdDate = document.createElement("td");
        tdDate.textContent = item.date || "-";
        tr.appendChild(tdDate);

        const tdAction = document.createElement("td");
        const del = document.createElement("button");
        del.className = "ghost-btn";
        del.textContent = "Delete";
        del.addEventListener("click", function () {
            if (!confirm("Delete this task?")) { return; }
            const all = ihPosted();
            const pos = all.findIndex(function (i) { return i.type === "task" && i.title === item.title && i.date === item.date; });
            if (pos > -1) { all.splice(pos, 1); ihSavePosted(all); }
            renderPosted();
        });
        tdAction.appendChild(del);
        tr.appendChild(tdAction);

        tasksBody.appendChild(tr);
    });
}

// ===== Post a task from this page =====
const postTaskModal = document.getElementById("postTaskModal");
const postTaskForm = document.getElementById("postTaskForm");
const postTaskBtn = document.getElementById("postTaskBtn");

if (postTaskBtn && postTaskModal) {
    postTaskBtn.addEventListener("click", function () {
        postTaskForm.reset();
        document.getElementById("taskError").textContent = "";
        postTaskModal.hidden = false;
    });
}
if (document.getElementById("cancelTask")) {
    document.getElementById("cancelTask").addEventListener("click", function () { postTaskModal.hidden = true; });
}
if (postTaskModal) {
    postTaskModal.addEventListener("click", function (e) { if (e.target === postTaskModal) { postTaskModal.hidden = true; } });
}
if (postTaskForm) {
    postTaskForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const title = document.getElementById("taskTitle").value.trim();
        if (title.length < 3) { document.getElementById("taskError").textContent = "Please enter a title."; return; }
        const item = {
            type: "task",
            title: title,
            field: document.getElementById("taskField").value,
            level: document.getElementById("taskLevel").value,
            date: new Date().toLocaleDateString("en-GB")
        };
        const all = ihPosted();
        all.push(item);
        ihSavePosted(all);
        postTaskModal.hidden = true;
        renderPosted();
    });
}

renderSubmissions();
renderPosted();
