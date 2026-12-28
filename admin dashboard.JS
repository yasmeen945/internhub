const logoutButton = document.querySelector("#logoutBtn");

if (logoutButton) {

    logoutButton.addEventListener("click", function (event) {

        event.preventDefault();

        const confirmLogout = confirm("Are you sure you want to log out?");

        if (confirmLogout) {

            alert("You have been logged out successfully!");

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

IH.requireRole("admin");


/* ===== Notifications dropdown ===== */
const notifBtn = document.getElementById("notifBtn");
const notifPanel = document.getElementById("notifPanel");
const notifDot = document.getElementById("notifDot");
const markAllRead = document.getElementById("markAllRead");
const notifList = document.getElementById("notifList");

if (notifBtn && notifPanel) {

    notifBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        notifPanel.classList.toggle("open");

        if (notifPanel.classList.contains("open") && notifDot) {
            notifDot.style.display = "none";
        }
    });

    document.addEventListener("click", function (event) {
        if (!notifPanel.contains(event.target) && event.target !== notifBtn) {
            notifPanel.classList.remove("open");
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            notifPanel.classList.remove("open");
        }
    });

    if (markAllRead) {
        markAllRead.addEventListener("click", function (event) {
            event.stopPropagation();
            notifList.querySelectorAll(".notif-item.unread").forEach(function (item) {
                item.classList.remove("unread");
            });
            if (notifDot) {
                notifDot.style.display = "none";
            }
        });
    }

}


/* ===== Review buttons (internships, tasks, reports) ===== */
const reviewModal = document.getElementById("reviewModal");
const rvTitle = document.getElementById("rvTitle");
const rvSub = document.getElementById("rvSub");
const rvLabel3 = document.getElementById("rvLabel3");
const rvValue3 = document.getElementById("rvValue3");
const rvStatus = document.getElementById("rvStatus");
const rvApprove = document.getElementById("rvApprove");
const rvReject = document.getElementById("rvReject");
const rvClose = document.getElementById("rvClose");

let reviewTarget = null;

function findCardByTitle(text) {
    const cards = document.querySelectorAll(".dashboard-card");
    for (let i = 0; i < cards.length; i++) {
        const heading = cards[i].querySelector(".card-header h2");
        if (heading && heading.textContent.indexOf(text) > -1) {
            return cards[i];
        }
    }
    return null;
}

function openReview(options) {

    reviewTarget = options;

    rvTitle.textContent = options.title;
    rvSub.textContent = options.sub;
    rvStatus.textContent = options.statusEl ? options.statusEl.textContent : "Pending";

    if (options.label3) {
        rvLabel3.parentElement.style.display = "flex";
        rvLabel3.textContent = options.label3;
        rvValue3.textContent = options.value3;
    } else {
        rvLabel3.parentElement.style.display = "none";
    }

    if (options.kind === "report") {
        rvApprove.textContent = "Resolve";
        rvReject.textContent = "Dismiss";
    } else {
        rvApprove.textContent = "Approve";
        rvReject.textContent = "Reject";
    }

    reviewModal.classList.add("open");

}

function closeReview() {
    reviewModal.classList.remove("open");
    reviewTarget = null;
}

function applyDecision(status, cssClass) {

    if (!reviewTarget) { return; }

    const statusEl = reviewTarget.statusEl;

    if (statusEl) {
        statusEl.textContent = status;
        statusEl.className = "status " + cssClass;
        statusEl.style.cursor = "default";
    }

    if (reviewTarget.actionCell) {
        reviewTarget.actionCell.innerHTML = "";
    }

    closeReview();

}


/* internships + tasks tables */
[
    { heading: "Pending Internship Approvals", nameIndex: 1, label3: "Date", valueIndex: 2 },
    { heading: "Pending Task Approvals", nameIndex: 1, label3: "Difficulty", valueIndex: 2 }
].forEach(function (config) {

    const card = findCardByTitle(config.heading);

    if (!card) { return; }

    card.querySelectorAll("tbody tr").forEach(function (row) {

        const button = row.querySelector(".review-btn");

        if (!button) { return; }

        button.addEventListener("click", function () {

            const cells = row.querySelectorAll("td");

            openReview({
                kind: "item",
                title: cells[config.nameIndex].textContent.trim(),
                sub: cells[0].textContent.trim(),
                statusEl: cells[3].querySelector(".status"),
                label3: config.label3,
                value3: cells[config.valueIndex].textContent.trim(),
                actionCell: cells[4]
            });

        });

    });

});


/* reports */
const reportsCard = findCardByTitle("Recent Reports");

if (reportsCard) {

    reportsCard.querySelectorAll(".report").forEach(function (item) {

        const badge = item.querySelector(".status.reported");

        if (!badge) { return; }

        badge.addEventListener("click", function () {

            openReview({
                kind: "report",
                title: item.querySelector(".report-content strong").textContent.trim(),
                sub: item.querySelector(".report-content p").textContent.trim(),
                statusEl: badge,
                label3: null
            });

        });

    });

}


if (rvApprove) {
    rvApprove.addEventListener("click", function () {
        if (reviewTarget && reviewTarget.kind === "report") {
            applyDecision("Resolved", "approved-status");
        } else {
            applyDecision("Approved", "approved-status");
        }
    });
}

if (rvReject) {
    rvReject.addEventListener("click", function () {
        if (reviewTarget && reviewTarget.kind === "report") {
            applyDecision("Dismissed", "dismissed-status");
        } else {
            applyDecision("Rejected", "rejected-status");
        }
    });
}

if (rvClose) {
    rvClose.addEventListener("click", closeReview);
}

if (reviewModal) {
    reviewModal.addEventListener("click", function (event) {
        if (event.target === reviewModal) { closeReview(); }
    });
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") { closeReview(); }
});
