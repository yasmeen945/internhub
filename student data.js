// ===== بيانات الطالب المشتركة (demo + localStorage) =====
// كل صفحات الطالب بتقرأ من هنا، فأي تغيير في صفحة بيبان في الباقي.
const IHStudent = (function () {

    const APP_KEY = "ih_applications";
    const TASK_KEY = "ih_tasks";
    const PROJ_KEY = "ih_projects";
    const SET_KEY = "ih_settings";

    const SEED_APPS = [
        { id: "a1", role: "UI/UX Intern", company: "TechNova", short: "TN", city: "Remote", date: "2026-12-20", status: "Under Review" },
        { id: "a2", role: "QA Engineer Intern", company: "Amazon", short: "AM", city: "Cairo", date: "2026-12-16", status: "Rejected" },
        { id: "a3", role: "Software Engineer Intern", company: "Future Web", short: "FW", city: "Hybrid", date: "2026-12-12", status: "Shortlisted" },
        { id: "a4", role: "Mobile Developer Intern", company: "Google", short: "GO", city: "Remote", date: "2026-12-09", status: "Under Review" },
        { id: "a5", role: "Data Analysis Intern", company: "Valeo", short: "VA", city: "Giza", date: "2026-12-04", status: "Shortlisted" }
    ];

    const SEED_TASKS = [
        {
            id: "t1", title: "Build a Landing Page", company: "TechNova", short: "TN",
            hours: 3, field: "Frontend", match: 90, status: "Available",
            brief: "Build a responsive landing page for a product launch: hero section, three feature cards and a footer. Must work on mobile."
        },
        {
            id: "t2", title: "Design a Mobile Login Screen", company: "DesignHub", short: "DH",
            hours: 2, field: "UI/UX", match: 84, status: "Available",
            brief: "Design a login screen for a mobile app: email and password fields, a primary button and an error state."
        },
        {
            id: "t3", title: "Fix a Responsive Navbar", company: "CodeCraft", short: "CC",
            hours: 2, field: "Frontend", match: 88, status: "In Progress",
            brief: "The navbar breaks under 600px. Make it collapse into a menu button without changing the desktop look."
        },
        {
            id: "t4", title: "Responsive Navbar", company: "CodeCraft", short: "CC",
            hours: 3, field: "Frontend", match: 100, status: "Completed", rating: 4.8, done: "2026-12-10"
        },
        {
            id: "t5", title: "Logo Redesign", company: "DesignHub", short: "DH",
            hours: 2, field: "UI/UX", match: 100, status: "Completed", rating: 4.5, done: "2026-11-28"
        }
    ];

    function copy(value) {
        return JSON.parse(JSON.stringify(value));
    }

    function read(key, seed) {
        try {
            const raw = localStorage.getItem(key);
            if (raw === null) {
                localStorage.setItem(key, JSON.stringify(seed));
                return copy(seed);
            }
            const parsed = JSON.parse(raw);
            return Array.isArray(seed) ? (Array.isArray(parsed) ? parsed : copy(seed)) : (parsed || copy(seed));
        } catch (e) {
            return copy(seed);
        }
    }

    function write(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
    }

    function today() {
        const d = new Date();
        return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    }

    // ---------- التقديمات ----------
    function apps() { return read(APP_KEY, SEED_APPS); }

    function hasApp(role, company) {
        return apps().some(function (a) {
            return a.status !== "Rejected" &&
                a.role.toLowerCase() === String(role).toLowerCase() &&
                a.company.toLowerCase() === String(company).toLowerCase();
        });
    }

    function addApp(app) {
        if (hasApp(app.role, app.company)) { return false; }
        const list = apps();
        list.unshift({
            id: "a" + Date.now(),
            role: app.role,
            company: app.company,
            short: app.short || String(app.company).slice(0, 2).toUpperCase(),
            city: app.city || "Remote",
            date: today(),
            status: "Under Review"
        });
        write(APP_KEY, list);
        return true;
    }

    function withdraw(id) {
        write(APP_KEY, apps().filter(function (a) { return a.id !== id; }));
    }

    // ---------- التاسكات ----------
    function tasks() { return read(TASK_KEY, SEED_TASKS); }

    function task(id) {
        return tasks().find(function (t) { return t.id === id; });
    }

    function startTask(id) {
        const list = tasks();
        const t = list.find(function (x) { return x.id === id; });
        if (t && t.status === "Available") {
            t.status = "In Progress";
            write(TASK_KEY, list);
        }
        return t;
    }

    function completeTask(id) {
        const list = tasks();
        const t = list.find(function (x) { return x.id === id; });
        if (t && t.status !== "Completed") {
            t.status = "Completed";
            t.rating = t.rating || 4.6;
            t.match = 100;
            t.done = today();
            write(TASK_KEY, list);
        }
        return t;
    }

    function completedTasks() {
        return tasks().filter(function (t) { return t.status === "Completed"; });
    }

    // ---------- المشاريع ----------
    function projects() { return read(PROJ_KEY, []); }

    function addProject(project) {
        const list = projects();
        list.unshift({
            id: "p" + Date.now(),
            title: project.title,
            link: project.link || "",
            about: project.about || "",
            date: today()
        });
        write(PROJ_KEY, list);
    }

    function removeProject(id) {
        write(PROJ_KEY, projects().filter(function (p) { return p.id !== id; }));
    }

    // ---------- الإعدادات ----------
    function settings() { return read(SET_KEY, { emailNotif: true, taskReminders: true }); }

    function saveSettings(patch) {
        write(SET_KEY, Object.assign(settings(), patch));
    }

    // ---------- توست ----------
    let toastTimer = null;
    function toast(message) {
        let box = document.getElementById("ihToast");
        if (!box) {
            box = document.createElement("div");
            box.id = "ihToast";
            box.className = "ih-toast";
            document.body.appendChild(box);
        }
        box.textContent = message;
        box.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { box.classList.remove("show"); }, 2600);
    }

    // ---------- الهيكل المشترك: الحماية + الدارك مود + الخروج + اللينك النشط ----------
    function paintDark(btn) {
        if (!btn) { return; }
        btn.textContent = document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
    }

    function initShell() {
        const me = IH.requireRole("student");
        if (!me) { return null; }

        const first = String(me.name || "Student").trim().split(" ")[0];
        const nameTag = document.querySelector(".topbar .student-info h4");
        if (nameTag) { nameTag.textContent = me.name; }
        const avatar = document.querySelector(".student-avatar");
        if (avatar) { avatar.textContent = first.charAt(0).toUpperCase(); }

        if (localStorage.getItem("darkMode") === "on") {
            document.body.classList.add("dark");
        }
        const darkBtn = document.getElementById("darkModeBtn");
        paintDark(darkBtn);
        if (darkBtn) {
            darkBtn.addEventListener("click", function () {
                document.body.classList.toggle("dark");
                localStorage.setItem("darkMode", document.body.classList.contains("dark") ? "on" : "off");
                paintDark(darkBtn);
            });
        }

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

        let file = "";
        try { file = decodeURIComponent(window.location.pathname.split("/").pop() || ""); } catch (e) { file = ""; }
        file = file.toLowerCase();
        document.querySelectorAll(".sidebar-nav a[data-page]").forEach(function (link) {
            if (link.getAttribute("data-page").toLowerCase() === file) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        });

        return me;
    }

    return {
        apps: apps, hasApp: hasApp, addApp: addApp, withdraw: withdraw,
        tasks: tasks, task: task, startTask: startTask, completeTask: completeTask, completedTasks: completedTasks,
        projects: projects, addProject: addProject, removeProject: removeProject,
        settings: settings, saveSettings: saveSettings,
        toast: toast, initShell: initShell, today: today
    };
})();
