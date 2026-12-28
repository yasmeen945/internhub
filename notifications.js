const logoutButton = document.querySelector("#logoutBtn");

if (logoutButton) {

    logoutButton.addEventListener("click", function (event) {

        event.preventDefault();

        const confirmLogout = confirm("Are you sure you want to log out?");

        if (confirmLogout) {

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


/* ===== Notifications data ===== */
const NOTIFICATIONS = [

    {
        id: "n1",
        ico: "👨‍🎓",
        color: "blue",
        text: "<b>Mohamed Ali</b> created a student account",
        time: "5 minutes ago",
        group: "Today",
        href: "admin students.html"
    },

    {
        id: "n2",
        ico: "💼",
        color: "orange",
        text: "<b>TechNova</b> posted a new internship waiting for approval",
        time: "25 minutes ago",
        group: "Today"
    },

    {
        id: "n13",
        ico: "📝",
        color: "orange",
        text: "<b>TechNova</b> posted a new task waiting for approval",
        time: "35 minutes ago",
        group: "Today"
    },

    {
        id: "n3",
        ico: "⚠️",
        color: "red",
        text: "New report from <b>Unknown company</b>",
        time: "1 hour ago",
        group: "Today"
    },

    {
        id: "n14",
        ico: "📝",
        color: "purple",
        text: "<b>DevWave</b> task <b>Create a REST API</b> received 3 submissions",
        time: "2 hours ago",
        group: "Today"
    },

    {
        id: "n4",
        read: true,
        ico: "🏢",
        color: "purple",
        text: "<b>DesignHub</b> signed up as a company",
        time: "2 hours ago",
        group: "Today"
    },

    {
        id: "n15",
        read: true,
        ico: "✅",
        color: "green",
        text: "Task <b>Fix a React Login Bug</b> was approved",
        time: "4 hours ago",
        group: "Today"
    },

    {
        id: "n5",
        read: true,
        ico: "✅",
        color: "green",
        text: "<b>DesignHub</b> submitted a task for review",
        time: "Yesterday",
        group: "Yesterday"
    },

    {
        id: "n6",
        ico: "👨‍🎓",
        color: "blue",
        text: "<b>Sarah Ahmed</b> completed her profile",
        time: "Yesterday",
        group: "Yesterday",
        href: "admin students.html"
    },

    {
        id: "n7",
        ico: "💼",
        color: "orange",
        text: "<b>DevWave</b> internship expired and needs renewal",
        time: "Yesterday",
        group: "Yesterday"
    },

    {
        id: "n8",
        read: true,
        ico: "📈",
        color: "purple",
        text: "Monthly statistics report is ready to download",
        time: "Yesterday",
        group: "Yesterday"
    },

    {
        id: "n9",
        ico: "⚠️",
        color: "red",
        text: "Report on <b>TechNova</b> internship was escalated",
        time: "2 days ago",
        group: "Earlier this week"
    },

    {
        id: "n10",
        read: true,
        ico: "🏢",
        color: "purple",
        text: "<b>CodeCraft</b> updated its company information",
        time: "3 days ago",
        group: "Earlier this week"
    },

    {
        id: "n11",
        read: true,
        ico: "✅",
        color: "green",
        text: "Internship <b>Frontend Developer</b> at TechNova was approved",
        time: "4 days ago",
        group: "Earlier this week"
    },

    {
        id: "n16",
        read: true,
        ico: "🚫",
        color: "red",
        text: "Task <b>Migrate a Site to a New Theme</b> was rejected",
        time: "3 days ago",
        group: "Earlier this week"
    },

    {
        id: "n12",
        read: true,
        ico: "🔔",
        color: "blue",
        text: "Welcome to InternHub admin panel",
        time: "1 week ago",
        group: "Earlier this week"
    }

];


/* ===== Saved state ===== */
function loadList(key) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return Array.isArray(value) ? value : [];
    } catch (e) {
        return [];
    }
}

function saveList(key, list) {
    try {
        localStorage.setItem(key, JSON.stringify(list));
    } catch (e) { }
}

const DEFAULT_READ = NOTIFICATIONS.filter(function (item) {
    return item.read === true;
}).map(function (item) {
    return item.id;
});

function hasKey(key) {
    try {
        return localStorage.getItem(key) !== null;
    } catch (e) {
        return false;
    }
}

let readIds = hasKey("ih_notif_read") ? loadList("ih_notif_read") : DEFAULT_READ.slice();
let deletedIds = loadList("ih_notif_deleted");


/* ===== Elements ===== */
const listBox = document.getElementById("notifPageList");
const emptyBox = document.getElementById("notifEmpty");
const countAll = document.getElementById("countAll");
const countUnread = document.getElementById("countUnread");
const markAllPage = document.getElementById("markAllPage");
const tabs = document.querySelectorAll(".notif-tab");

let activeTab = "all";


function visibleItems() {
    return NOTIFICATIONS.filter(function (item) {
        return deletedIds.indexOf(item.id) === -1;
    });
}

function isUnread(item) {
    return readIds.indexOf(item.id) === -1;
}


/* ===== Render ===== */
function render() {

    const items = visibleItems();
    const unreadItems = items.filter(isUnread);
    const shown = activeTab === "unread" ? unreadItems : items;

    countAll.textContent = items.length;
    countUnread.textContent = unreadItems.length;
    markAllPage.disabled = unreadItems.length === 0;

    listBox.innerHTML = "";

    if (shown.length === 0) {
        emptyBox.classList.add("show");
        return;
    }

    emptyBox.classList.remove("show");

    let currentGroup = "";

    shown.forEach(function (item) {

        if (item.group !== currentGroup) {

            currentGroup = item.group;

            const day = document.createElement("div");
            day.className = "notif-day";
            day.textContent = currentGroup;
            listBox.appendChild(day);

        }

        const row = document.createElement("div");
        row.className = "notif-row" + (isUnread(item) ? " unread" : "");
        row.setAttribute("data-id", item.id);

        const icon = document.createElement("div");
        icon.className = "nico " + item.color;
        icon.textContent = item.ico;

        const body = document.createElement("div");
        body.className = "nbody";

        const text = document.createElement("p");
        text.innerHTML = item.text;

        const time = document.createElement("span");
        time.textContent = item.time;

        body.appendChild(text);
        body.appendChild(time);

        const side = document.createElement("div");
        side.className = "nside";

        if (item.href) {
            const chev = document.createElement("span");
            chev.className = "nchev";
            chev.textContent = "›";
            side.appendChild(chev);
        }

        const del = document.createElement("button");
        del.type = "button";
        del.className = "ndelete";
        del.title = "Delete notification";
        del.textContent = "×";

        del.addEventListener("click", function (event) {
            event.stopPropagation();
            deletedIds.push(item.id);
            saveList("ih_notif_deleted", deletedIds);
            render();
        });

        side.appendChild(del);

        row.appendChild(icon);
        row.appendChild(body);
        row.appendChild(side);

        row.addEventListener("click", function () {

            if (isUnread(item)) {
                readIds.push(item.id);
                saveList("ih_notif_read", readIds);
            }

            if (item.href) {
                window.location.href = item.href;
                return;
            }

            render();

        });

        listBox.appendChild(row);

    });

}


/* ===== Tabs ===== */
tabs.forEach(function (tab) {

    tab.addEventListener("click", function () {

        tabs.forEach(function (other) {
            other.classList.remove("active");
        });

        tab.classList.add("active");
        activeTab = tab.getAttribute("data-tab");
        render();

    });

});


/* ===== Mark all as read ===== */
markAllPage.addEventListener("click", function () {

    visibleItems().forEach(function (item) {
        if (isUnread(item)) {
            readIds.push(item.id);
        }
    });

    saveList("ih_notif_read", readIds);
    render();

});


render();

IH.requireRole("admin");
