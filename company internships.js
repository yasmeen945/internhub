// Company internships page: posting a new internship. Dark mode, logout and the
// header name come from company common.js.

// ===== Post Internship =====
const STORE_KEY = "ih_posted_" + (meCompany ? meCompany.email : "");
const modal = document.getElementById("postModal");
const postForm = document.getElementById("postForm");
const tbody = document.getElementById("internshipsBody");
const countTag = document.getElementById("internshipCount");

function loadPosted() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || []; } catch (e) { return []; }
}
function savePosted(list) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(list)); } catch (e) {}
}

function updateCount() {
    if (countTag && tbody) { countTag.textContent = tbody.children.length; }
}

function addRow(item) {
    const row = document.createElement("tr");

    const tdTitle = document.createElement("td");
    const strong = document.createElement("strong");
    strong.textContent = item.title;
    const small = document.createElement("small");
    small.textContent = item.field || "-";
    tdTitle.appendChild(strong);
    tdTitle.appendChild(small);
    row.appendChild(tdTitle);

    const tdApplicants = document.createElement("td");
    tdApplicants.textContent = "0";
    row.appendChild(tdApplicants);

    const tdStatus = document.createElement("td");
    const span = document.createElement("span");
    span.className = "status pending-status";
    span.textContent = "Pending Approval";
    tdStatus.appendChild(span);
    row.appendChild(tdStatus);

    const tdDeadline = document.createElement("td");
    tdDeadline.textContent = item.deadline || "-";
    row.appendChild(tdDeadline);

    const tdAction = document.createElement("td");
    const btn = document.createElement("button");
    btn.className = "details-btn";
    btn.textContent = "Details";
    tdAction.appendChild(btn);
    row.appendChild(tdAction);

    row._item = item;
    wireDetails(row);
    attachDelete(row);
    tbody.prepend(row);
    updateCount();
}

function openModal() {
    document.getElementById("modalError").textContent = "";
    postForm.reset();
    modal.hidden = false;
}
function closeModal() { modal.hidden = true; }

const postBtn = document.getElementById("postInternshipBtn");
if (postBtn) { postBtn.addEventListener("click", openModal); }
if (modal) {
    document.getElementById("cancelPost").addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) { if (e.target === modal) { closeModal(); } });
}

if (postForm) {
    postForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const title = document.getElementById("itemTitle").value.trim();
        if (title.length < 3) {
            document.getElementById("modalError").textContent = "Please enter a title.";
            return;
        }
        const item = {
            type: "internship",
            title: title,
            field: document.getElementById("itemField").value,
            deadline: document.getElementById("itemDeadline").value,
            skills: document.getElementById("itemSkills").value,
            date: new Date().toLocaleDateString("en-GB")
        };
        const list = loadPosted();
        list.push(item);
        savePosted(list);
        addRow(item);
        closeModal();
    });
}


// ===== Details =====
const DETAILS = {
    "Frontend Developer Intern": {
        field: "Technology", applicants: "42", status: "Active", deadline: "June 15",
        skills: "HTML, CSS, JavaScript, React",
        description: "Build and maintain the company's web pages, work closely with the design team, and turn mockups into responsive interfaces."
    },
    "UI/UX Design Intern": {
        field: "Design", applicants: "31", status: "Active", deadline: "June 20",
        skills: "Figma, UX Research, Prototyping",
        description: "Research how students use the platform, design user flows, and prepare clickable prototypes for the development team."
    },
    "Backend Developer Intern": {
        field: "Technology", applicants: "27", status: "Active", deadline: "June 25",
        skills: "Node.js, SQL, REST APIs",
        description: "Work on the server side of the platform: database design, API endpoints, and connecting the frontend to real data."
    },
    "Digital Marketing Intern": {
        field: "Marketing", applicants: "18", status: "Draft", deadline: "July 2",
        skills: "Social Media, Content Writing, Analytics",
        description: "Plan social media content, write posts for students, and follow the results of each campaign."
    },
    "Data Analysis Intern": {
        field: "Data", applicants: "12", status: "Closed", deadline: "May 30",
        skills: "Excel, SQL, Data Visualization",
        description: "Collect and clean data about internships and applications, then build simple reports for the team."
    }
};

const detailsModal = document.getElementById("detailsModal");

function fillDetails(row) {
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
}

function closeDetails() { if (detailsModal) { detailsModal.hidden = true; } }

function wireDetails(row) {
    const btn = row.querySelector(".details-btn");
    if (!btn) { return; }
    btn.addEventListener("click", function () {
        fillDetails(row);
        detailsModal.hidden = false;
    });
}

document.querySelectorAll("#internshipsBody tr").forEach(wireDetails);

if (detailsModal) {
    document.getElementById("closeDetails").addEventListener("click", closeDetails);
    detailsModal.addEventListener("click", function (e) { if (e.target === detailsModal) { closeDetails(); } });
}

// show what was posted before
loadPosted().filter(function (i) { return i.type === "internship"; }).forEach(addRow);
updateCount();

// ===== Delete an internship =====
function deletedKey() { return "ih_deleted_internships_" + (meCompany ? meCompany.email : ""); }
function deletedTitles() {
    try { return JSON.parse(localStorage.getItem(deletedKey())) || []; } catch (e) { return []; }
}
function addDeleted(title) {
    const list = deletedTitles();
    if (list.indexOf(title) === -1) { list.push(title); }
    try { localStorage.setItem(deletedKey(), JSON.stringify(list)); } catch (e) {}
}

function attachDelete(row) {
    const cells = row.querySelectorAll("td");
    const actionCell = cells[cells.length - 1];
    if (!actionCell || actionCell.querySelector(".delete-btn")) { return; }
    if (!actionCell.querySelector(".action-group")) {
        const g = document.createElement("div");
        g.className = "action-group";
        while (actionCell.firstChild) { g.appendChild(actionCell.firstChild); }
        actionCell.appendChild(g);
    }
    const btn = document.createElement("button");
    btn.className = "ghost-btn delete-btn";
    btn.textContent = "Delete";
    btn.style.marginLeft = "6px";
    btn.addEventListener("click", function () {
        const strong = row.querySelector("td strong");
        const title = strong ? strong.textContent : "this internship";
        if (!confirm('Delete "' + title + '"?')) { return; }
        if (row._item) {
            const all = loadPosted();
            const pos = all.findIndex(function (i) {
                return i.type === "internship" && i.title === row._item.title && i.date === row._item.date;
            });
            if (pos > -1) { all.splice(pos, 1); savePosted(all); }
        } else if (title) {
            addDeleted(title);
        }
        row.remove();
        updateCount();
    });
    const group = actionCell.querySelector(".action-group");
    if (group) { group.appendChild(btn); } else { actionCell.appendChild(btn); }
}

// hide what was deleted before, and put a Delete button on every row
const goneTitles = deletedTitles();
document.querySelectorAll("#internshipsBody tr").forEach(function (row) {
    const strong = row.querySelector("td strong");
    if (strong && goneTitles.indexOf(strong.textContent) > -1) { row.remove(); return; }
    attachDelete(row);
});
updateCount();
