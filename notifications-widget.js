/* ===== Notification bell + dropdown =====
   نفس الشكل في صفحات الأدمن والطالب والشركة، والمحتوى بيتغير حسب نوع الحساب. */

(function () {

    const ADMIN_ITEMS = [
        { id: "n1", ico: "👨‍🎓", color: "blue", text: "<b>Mohamed Ali</b> created a student account", time: "5 minutes ago" },
        { id: "n2", ico: "💼", color: "orange", text: "<b>TechNova</b> posted a new internship waiting for approval", time: "25 minutes ago" },
        { id: "n3", ico: "⚠️", color: "red", text: "New report from <b>Unknown company</b>", time: "1 hour ago" },
        { id: "n5", ico: "✅", color: "green", text: "<b>DesignHub</b> submitted a task for review", time: "Yesterday" }
    ];

    const STUDENT_ITEMS = [
        { id: "s1", ico: "📄", color: "blue", text: "Your application to <b>Google</b> is under review", time: "10 minutes ago" },
        { id: "s2", ico: "👀", color: "orange", text: "<b>TechNova</b> viewed your portfolio", time: "2 hours ago" },
        { id: "s3", ico: "⭐", color: "green", text: "New match: <b>Data Science Intern</b> at Microsoft (79%)", time: "Yesterday" },
        { id: "s4", ico: "✅", color: "green", text: "Your task <b>Responsive Navbar</b> was rated 4.8", time: "2 days ago" }
    ];

    const COMPANY_ITEMS = [
        { id: "c1", ico: "👩‍🎓", color: "blue", text: "<b>Sara Ali</b> applied to Frontend Intern", time: "5 minutes ago" },
        { id: "c2", ico: "📝", color: "orange", text: "<b>Ahmed Mohamed</b> submitted a task for review", time: "1 hour ago" },
        { id: "c3", ico: "✅", color: "green", text: "Your internship <b>Backend Intern</b> was approved", time: "Yesterday" },
        { id: "c4", ico: "⚠️", color: "red", text: "A student reported a problem with an internship", time: "2 days ago" }
    ];

    const btn = document.getElementById("notifBtn");
    if (!btn) { return; }

    const dot = document.getElementById("notifDot");

    /* --- نوع الحساب --- */
    let role = "";
    try {
        let user = null;
        try { if (typeof IH !== "undefined" && IH && IH.current) { user = IH.current(); } } catch (e) { user = null; }
        role = user ? user.role : "";
    } catch (e) { role = ""; }

    const isStudent = role === "student";
    const isCompany = role === "company";

    const ITEMS = isStudent ? STUDENT_ITEMS : (isCompany ? COMPANY_ITEMS : ADMIN_ITEMS);
    const ALL_IDS = ITEMS.map(function (item) { return item.id; });

    /* --- حالة القراءة --- */
    function loadList(key) {
        try {
            const value = JSON.parse(localStorage.getItem(key));
            return Array.isArray(value) ? value : null;
        } catch (e) {
            return null;
        }
    }

    function saveList(key, list) {
        try { localStorage.setItem(key, JSON.stringify(list)); } catch (e) { }
    }

    const READ_KEY = "ih_notif_read_" + (role || "admin");
    const DELETED_KEY = "ih_notif_deleted_" + (role || "admin");

    function readIds() {
        const stored = loadList(READ_KEY);
        return stored === null ? [] : stored;
    }

    function deletedIds() {
        const stored = loadList(DELETED_KEY);
        return stored === null ? [] : stored;
    }

    function hasUnread() {
        const read = readIds();
        const deleted = deletedIds();
        return ALL_IDS.some(function (id) {
            return read.indexOf(id) === -1 && deleted.indexOf(id) === -1;
        });
    }

    if (dot && !hasUnread()) { dot.style.display = "none"; }

    /* --- بناء القائمة --- */
    const panel = document.createElement("div");
    panel.className = "notif-panel";
    panel.id = "notifPanel";

    const head = document.createElement("div");
    head.className = "notif-head";

    const headTitle = document.createElement("strong");
    headTitle.textContent = "Notifications";

    const markAll = document.createElement("button");
    markAll.type = "button";
    markAll.textContent = "Mark all as read";

    head.appendChild(headTitle);
    head.appendChild(markAll);

    const list = document.createElement("div");
    list.className = "notif-list";

    ITEMS.forEach(function (item) {

        const row = document.createElement("div");
        row.className = "notif-item" + (readIds().indexOf(item.id) === -1 ? " unread" : "");

        const icon = document.createElement("div");
        icon.className = "notif-ico " + item.color;
        icon.textContent = item.ico;

        const text = document.createElement("div");
        text.className = "notif-text";

        const line = document.createElement("p");
        line.innerHTML = item.text;

        const when = document.createElement("span");
        when.textContent = item.time;

        text.appendChild(line);
        text.appendChild(when);

        row.appendChild(icon);
        row.appendChild(text);

        row.addEventListener("click", function () {
            const read = readIds();
            if (read.indexOf(item.id) === -1) {
                read.push(item.id);
                saveList(READ_KEY, read);
            }
            row.classList.remove("unread");
            if (dot && !hasUnread()) { dot.style.display = "none"; }
        });

        list.appendChild(row);
    });

    panel.appendChild(head);
    panel.appendChild(list);

    /* صفحة الإشعارات الكاملة للأدمن بس */
    if (!isStudent && !isCompany) {
        const foot = document.createElement("a");
        foot.className = "notif-foot";
        foot.href = "notifications.html";
        foot.textContent = "View all notifications";
        panel.appendChild(foot);
    }

    const wrap = btn.parentElement;

    if (wrap && wrap.classList.contains("notification-wrap")) {
        wrap.appendChild(panel);
    } else {
        return;
    }

    /* --- التشغيل --- */
    btn.addEventListener("click", function (event) {
        event.stopPropagation();
        panel.classList.toggle("open");
    });

    document.addEventListener("click", function (event) {
        if (!panel.contains(event.target) && event.target !== btn) {
            panel.classList.remove("open");
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") { panel.classList.remove("open"); }
    });

    markAll.addEventListener("click", function (event) {
        event.stopPropagation();

        const read = readIds();
        ALL_IDS.forEach(function (id) {
            if (read.indexOf(id) === -1) { read.push(id); }
        });
        saveList(READ_KEY, read);

        list.querySelectorAll(".notif-item").forEach(function (row) {
            row.classList.remove("unread");
        });

        if (dot) { dot.style.display = "none"; }
    });

    /* ترتيب زرار الجرس قبل الصورة والاسم */
    if (window.ihPlaceBell) { window.ihPlaceBell(); }

})();
