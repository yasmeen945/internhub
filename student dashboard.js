const me = IHStudent.initShell();

const JOBS = {
    "Frontend Developer Intern": {
        company: "TechNova", short: "TN", city: "Remote", match: 92,
        desc: "Build and maintain the marketing pages with HTML, CSS and JavaScript. You will work with the design team on new sections, fix responsive issues and keep the pages fast."
    },
    "Web Developer Intern": {
        company: "CodeCraft", short: "CC", city: "Cairo", match: 88,
        desc: "Join a small team building web apps for clients with HTML, CSS and JavaScript. You will take small features from design to delivery and get feedback on every task."
    }
};

let currentJob = null;

const recentApps = document.getElementById("recentApps");
const recTasks = document.getElementById("recTasks");
const recentPortfolio = document.getElementById("recentPortfolio");

function badgeClass(status) {
    if (status === "Under Review") { return "pending"; }
    if (status === "Shortlisted") { return "accepted"; }
    if (status === "Rejected") { return "rejected"; }
    if (status === "Completed") { return "done"; }
    if (status === "In Progress") { return "ongoing"; }
    return "available";
}

function paintStats() {
    document.getElementById("statApps").textContent = IHStudent.apps().length;
}

function paintApps() {
    const list = IHStudent.apps().slice(0, 3);

    if (!list.length) {
        recentApps.innerHTML = '<div class="empty-box"><b>No applications yet</b>Open <a href="internships.html">Find Internships</a> and apply.</div>';
        return;
    }

    recentApps.innerHTML = list.map(function (a) {
        return '<div class="application-item">' +
            '<div class="application-logo">' + a.short + '</div>' +
            '<div><h3>' + a.role + '</h3><p>' + a.company + '</p></div>' +
            '<span class="' + badgeClass(a.status) + '">' + a.status + '</span>' +
        '</div>';
    }).join("");
}

function paintTasks() {
    const open = IHStudent.tasks().filter(function (t) { return t.status !== "Completed"; }).slice(0, 2);

    if (!open.length) {
        recTasks.innerHTML = '<div class="empty-box"><b>All tasks finished</b>Great work - new tasks appear every week.</div>';
        return;
    }

    recTasks.innerHTML = open.map(function (t) {
        const label = t.status === "In Progress" ? "Continue" : "Start Task";
        return '<div class="internship-item">' +
            '<div class="company-small-logo">' + t.short + '</div>' +
            '<div class="internship-info">' +
                '<h3>' + t.title + '</h3>' +
                '<p>' + t.company + ' • ' + t.hours + ' hours • ' + t.field + '</p>' +
                '<span>' + t.match + '% Match</span>' +
            '</div>' +
            '<button class="task-btn" type="button" data-task="' + t.id + '">' + label + '</button>' +
        '</div>';
    }).join("");
}

function paintPortfolio() {
    const done = IHStudent.completedTasks();

    if (!done.length) {
        recentPortfolio.innerHTML = '<div class="empty-box"><b>No certificates yet</b>Finish a task to earn your first one.</div>';
        return;
    }

    recentPortfolio.innerHTML = done.slice(0, 2).map(function (t) {
        return '<div class="application-item">' +
            '<div class="application-logo">🏅</div>' +
            '<div><h3>' + t.title + '</h3><p>' + t.company + ' • Rated ' + t.rating + '/5</p></div>' +
            '<span class="pending">Certified</span>' +
        '</div>';
    }).join("");
}

function paintLevel() {
    const note = document.getElementById("levelNote");
    if (!note) { return; }
    if (me && me.level) {
        note.innerHTML = 'Your level: <b>' + me.level + '</b> (from your skill test)';
    } else {
        note.innerHTML = 'Your level: <b>Not tested yet</b> · <a href="skill-test.html">Take the skill test</a>';
    }
}

function paintAll() {
    paintStats();
    paintApps();
    paintTasks();
    paintPortfolio();
    paintLevel();
}

// ---------- Top Match modal ----------
const jobModal = document.getElementById("jobModal");
const applyBtn = document.getElementById("jobApply");

function openJob(title) {
    const job = JOBS[title];
    if (!job) { return; }

    currentJob = Object.assign({ title: title }, job);

    document.getElementById("jobTitle").textContent = title;
    document.getElementById("jobMeta").textContent = job.company + " • " + job.city + " • " + job.match + "% match";
    document.getElementById("jobDesc").textContent = job.desc;

    if (IHStudent.hasApp(title, job.company)) {
        applyBtn.textContent = "Applied ✓";
        applyBtn.disabled = true;
    } else {
        applyBtn.textContent = "Apply now";
        applyBtn.disabled = false;
    }

    jobModal.hidden = false;
}

function closeJob() {
    jobModal.hidden = true;
    currentJob = null;
}

document.querySelectorAll("[data-job]").forEach(function (btn) {
    btn.addEventListener("click", function () { openJob(btn.getAttribute("data-job")); });
});

document.getElementById("jobClose").addEventListener("click", closeJob);
document.getElementById("jobCancel").addEventListener("click", closeJob);

jobModal.addEventListener("click", function (event) {
    if (event.target === jobModal) { closeJob(); }
});

applyBtn.addEventListener("click", function () {
    if (!currentJob) { return; }
    const added = IHStudent.addApp({
        role: currentJob.title,
        company: currentJob.company,
        short: currentJob.short,
        city: currentJob.city
    });

    applyBtn.textContent = "Applied ✓";
    applyBtn.disabled = true;
    IHStudent.toast(added ? "Application sent to " + currentJob.company : "You already applied to this internship");
    paintAll();
});

// ---------- tasks ----------
recTasks.addEventListener("click", function (event) {
    const btn = event.target.closest("[data-task]");
    if (!btn) { return; }
    const t = IHStudent.task(btn.getAttribute("data-task"));
    if (!t) { return; }

    if (t.status === "Available") {
        IHStudent.startTask(t.id);
        IHStudent.toast("Task started - opening My Tasks");
    }

    setTimeout(function () { window.location.href = "student tasks.html"; }, 500);
});

// ---------- CV ----------
const DEMO_SKILLS = ["HTML", "CSS", "JavaScript", "Git"];
const cvInput = document.getElementById("cvFile");
const cvInfo = document.getElementById("cvInfo");
const cvSkills = document.getElementById("cvSkills");

function showCv(name, skills) {
    const list = (skills && skills.length) ? skills : DEMO_SKILLS;
    cvInfo.textContent = "✓ " + name + " — skills found:";
    cvSkills.innerHTML = list.map(function (k) { return "<span>" + k + "</span>"; }).join("");
}

if (me && me.cvName) { showCv(me.cvName, me.skills); }

if (cvInput) {
    cvInput.addEventListener("change", function () {
        const file = cvInput.files[0];
        if (!file) { return; }

        if (!file.name.toLowerCase().endsWith(".pdf")) {
            IHUI.toast("Please upload a PDF file.", "error");
            cvInput.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            IHUI.toast("File is too large (max 5 MB).", "error");
            cvInput.value = "";
            return;
        }

        IH.update({ cvName: file.name, skills: DEMO_SKILLS });
        showCv(file.name, DEMO_SKILLS);
        IHStudent.toast("CV uploaded - your skills are now on your profile");
    });
}

paintAll();
