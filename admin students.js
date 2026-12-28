/* ===== Admin Students page ===== */

IH.requireRole("admin");

/* ---------- dark mode ---------- */
const darkBtn = document.getElementById("darkModeBtn");

if (localStorage.getItem("darkMode") === "on") {
    document.body.classList.add("dark");
    darkBtn.textContent = "☀️ Light Mode";
}

darkBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("darkMode", "on");
        darkBtn.textContent = "☀️ Light Mode";
    } else {
        localStorage.setItem("darkMode", "off");
        darkBtn.textContent = "🌙 Dark Mode";
    }
});

/* ---------- log out ---------- */
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function (event) {
        event.preventDefault();
        if (confirm("Are you sure you want to log out?")) {
            IH.logout();
            window.location.href = "login.html";
        }
    });
}

/* ---------- data ---------- */
// البيانات بتيجي من الداتابيز (ih_users بيتحدث من الـ API)، والديمو ده احتياطي بس
const DEMO_STUDENTS = [
    { name: "Mohamed Ali", email: "Mohamed@email.com", spec: "Frontend", level: "Advanced", apps: 6, joined: "Today", status: "Active" },
    { name: "Sarah Ahmed", email: "sarah@email.com", spec: "UI/UX Design", level: "Intermediate", apps: 4, joined: "Yesterday", status: "Active" },
    { name: "Youssef Kamal", email: "youssef@email.com", spec: "Backend", level: "Advanced", apps: 8, joined: "Dec 24, 2026", status: "Active" },
    { name: "Nour Hassan", email: "nour@email.com", spec: "Frontend", level: "Beginner", apps: 2, joined: "Dec 22, 2026", status: "Active" },
    { name: "Omar Tarek", email: "omar@email.com", spec: "Backend", level: "Intermediate", apps: 3, joined: "Dec 20, 2026", status: "Suspended" },
    { name: "Mariam Adel", email: "mariam@email.com", spec: "UI/UX Design", level: "Advanced", apps: 7, joined: "Dec 18, 2026", status: "Active" },
    { name: "Khaled Ibrahim", email: "khaled@email.com", spec: "Frontend", level: "Intermediate", apps: 5, joined: "Dec 15, 2026", status: "Active" },
    { name: "Habiba Samir", email: "habiba@email.com", spec: "UI/UX Design", level: "Beginner", apps: 1, joined: "Dec 12, 2026", status: "Active" },
    { name: "Ali Mostafa", email: "ali@email.com", spec: "Backend", level: "Advanced", apps: 9, joined: "Dec 10, 2026", status: "Active" },
    { name: "Salma Fouad", email: "salma@email.com", spec: "Frontend", level: "Intermediate", apps: 4, joined: "Dec 8, 2026", status: "Active" },
    { name: "Ahmed Nabil", email: "ahmed@email.com", spec: "Backend", level: "Beginner", apps: 2, joined: "Nov 29, 2026", status: "Suspended" },
    { name: "Dina Sherif", email: "dina@email.com", spec: "UI/UX Design", level: "Intermediate", apps: 6, joined: "Nov 25, 2026", status: "Active" }
];

function usersFromApi() {
    let list = [];
    try { list = JSON.parse(localStorage.getItem("ih_users") || "[]"); } catch (e) { list = []; }
    return (list || []).filter(function (u) { return u.role === "student"; }).map(function (u) {
        return {
            name: u.name,
            email: u.email,
            spec: u.specialization || "Frontend",
            level: u.level || "Beginner",
            apps: u.apps || 0,
            joined: u.created_at ? String(u.created_at).slice(0, 10) : "—",
            status: u.status || "Active"
        };
    });
}

const FROM_API = usersFromApi();
const STUDENTS = FROM_API.length ? FROM_API : DEMO_STUDENTS;

const tbody = document.getElementById("studentsBody");
const searchInput = document.getElementById("searchInput");
const specFilter = document.getElementById("specFilter");
const levelFilter = document.getElementById("levelFilter");
const statusFilter = document.getElementById("statusFilter");

const levelClass = {
    "Advanced": "skill-advanced",
    "Intermediate": "skill-intermediate",
    "Beginner": "skill-beginner"
};

function statusClass(status) {
    return status === "Active" ? "status active-status" : "status suspended-status";
}

function filtered() {
    const q = searchInput.value.trim().toLowerCase();
    const spec = specFilter.value;
    const level = levelFilter.value;
    const status = statusFilter.value;

    return STUDENTS.filter(function (s) {
        const matchQ = !q || s.name.toLowerCase().indexOf(q) !== -1 || s.email.toLowerCase().indexOf(q) !== -1;
        const matchSpec = spec === "all" || s.spec === spec;
        const matchLevel = level === "all" || s.level === level;
        const matchStatus = status === "all" || s.status === status;
        return matchQ && matchSpec && matchLevel && matchStatus;
    });
}

function render() {
    const rows = filtered();
    tbody.innerHTML = "";

    if (rows.length === 0) {
        const tr = document.createElement("tr");
        tr.className = "empty-row";
        tr.innerHTML = "<td colspan='8'>No students match this search.</td>";
        tbody.appendChild(tr);
        return;
    }

    rows.forEach(function (s) {
        const index = STUDENTS.indexOf(s);
        const tr = document.createElement("tr");

        const initials = s.name.trim().charAt(0).toUpperCase();

        tr.innerHTML =
            "<td><div class='user'><div class='user-avatar'>" + initials + "</div><strong>" + s.name + "</strong></div></td>" +
            "<td>" + s.email + "</td>" +
            "<td>" + s.spec + "</td>" +
            "<td><span class='skill-badge " + levelClass[s.level] + "'>" + s.level + "</span></td>" +
            "<td>" + s.apps + "</td>" +
            "<td>" + s.joined + "</td>" +
            "<td><span class='" + statusClass(s.status) + "'>" + s.status + "</span></td>" +
            "<td><div class='row-actions'>" +
            "<button class='action-btn btn-view' data-view='" + index + "'>View</button>" +
            "<button class='action-btn " + (s.status === "Active" ? "btn-suspend" : "btn-activate") + "' data-toggle='" + index + "'>" +
            (s.status === "Active" ? "Suspend" : "Activate") + "</button>" +
            "</div></td>";

        tbody.appendChild(tr);
    });

    tbody.querySelectorAll("[data-view]").forEach(function (btn) {
        btn.addEventListener("click", function () {
            openModal(Number(btn.getAttribute("data-view")));
        });
    });

    tbody.querySelectorAll("[data-toggle]").forEach(function (btn) {
        btn.addEventListener("click", function () {
            const i = Number(btn.getAttribute("data-toggle"));
            STUDENTS[i].status = STUDENTS[i].status === "Active" ? "Suspended" : "Active";
            render();
            updateStats();
        });
    });
}

function updateStats() {
    const total = STUDENTS.length;
    const newThisMonth = STUDENTS.filter(function (s) {
        return s.joined.indexOf("Dec") === 0 || s.joined === "Today" || s.joined === "Yesterday";
    }).length;
    const verified = STUDENTS.filter(function (s) {
        return s.level === "Advanced" || s.level === "Intermediate";
    }).length;
    const suspended = STUDENTS.filter(function (s) {
        return s.status === "Suspended";
    }).length;

    document.getElementById("statTotal").textContent = total.toLocaleString();
    document.getElementById("statNew").textContent = newThisMonth;
    document.getElementById("statVerified").textContent = verified;
    document.getElementById("statSuspended").textContent = suspended;
}

/* ---------- modal ---------- */
const modal = document.getElementById("studentModal");

function openModal(i) {
    const s = STUDENTS[i];
    document.getElementById("modalName").textContent = s.name;
    document.getElementById("modalEmail").textContent = s.email;
    document.getElementById("modalSpec").textContent = s.spec;
    document.getElementById("modalLevel").textContent = s.level;
    document.getElementById("modalApps").textContent = s.apps;
    document.getElementById("modalJoined").textContent = s.joined;
    document.getElementById("modalStatus").textContent = s.status;
    modal.classList.add("open");
}

document.getElementById("modalClose").addEventListener("click", function () {
    modal.classList.remove("open");
});

modal.addEventListener("click", function (e) {
    if (e.target === modal) {
        modal.classList.remove("open");
    }
});

/* ---------- export csv ---------- */
document.getElementById("exportBtn").addEventListener("click", function () {
    const rows = filtered();
    let csv = "Name,Email,Specialization,Skill Level,Applications,Joined,Status\n";

    rows.forEach(function (s) {
        csv += '"' + s.name + '","' + s.email + '","' + s.spec + '","' + s.level + '",' +
            s.apps + ',"' + s.joined + '","' + s.status + '"\n';
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "students.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
});

/* ---------- wire filters ---------- */
[searchInput, specFilter, levelFilter, statusFilter].forEach(function (el) {
    el.addEventListener("input", render);
    el.addEventListener("change", render);
});

render();
updateStats();
