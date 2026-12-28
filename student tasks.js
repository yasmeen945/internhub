IHStudent.initShell();

let filter = "All";

const list = document.getElementById("taskList");
const summary = document.getElementById("taskSummary");

function badgeClass(status) {
    if (status === "Available") { return "available"; }
    if (status === "In Progress") { return "ongoing"; }
    return "done";
}

function actionFor(t) {
    if (t.status === "Available") {
        return '<button class="btn-primary btn-small" type="button" data-start="' + t.id + '">Start Task</button>';
    }
    if (t.status === "In Progress") {
        return '<button class="btn-primary btn-small" type="button" data-done="' + t.id + '">Mark as Done</button>';
    }
    return '<a class="btn-ghost btn-small" href="student portfolio.html">In Portfolio</a>';
}

function paint() {
    const all = IHStudent.tasks();
    const shown = filter === "All" ? all : all.filter(function (t) { return t.status === filter; });
    const open = all.filter(function (t) { return t.status !== "Completed"; }).length;

    summary.textContent = open + " open tasks • " + all.filter(function (t) { return t.status === "Completed"; }).length + " completed";

    document.querySelectorAll("#taskTabs .tab").forEach(function (tab) {
        tab.classList.toggle("active", tab.getAttribute("data-filter") === filter);
    });

    if (!shown.length) {
        list.innerHTML = '<div class="empty-box"><b>Nothing here yet</b>Start a task and it will show up in this tab.</div>';
        return;
    }

    list.innerHTML = shown.map(function (t) {
        const meta = t.status === "Completed"
            ? t.company + ' • Rated ' + t.rating + '/5 • Done ' + t.done
            : t.company + ' • ' + t.hours + ' hours • ' + t.field + ' • ' + t.match + '% match';
        return '<div class="list-row">' +
            '<div class="row-logo">' + t.short + '</div>' +
            '<div class="row-main"><h3>' + t.title + '</h3><p>' + meta + '</p></div>' +
            '<div class="row-side">' +
                '<span class="badge ' + badgeClass(t.status) + '">' + t.status + '</span>' +
                actionFor(t) +
            '</div>' +
        '</div>';
    }).join("");
}

list.addEventListener("click", function (event) {
    const start = event.target.closest("[data-start]");
    const done = event.target.closest("[data-done]");

    if (start) {
        IHStudent.startTask(start.getAttribute("data-start"));
        IHStudent.toast("Task started - good luck!");
        filter = "In Progress";
        paint();
        return;
    }

    if (done) {
        const t = IHStudent.completeTask(done.getAttribute("data-done"));
        IHStudent.toast("Well done! " + t.title + " is now in your portfolio");
        filter = "Completed";
        paint();
    }
});

document.getElementById("taskTabs").addEventListener("click", function (event) {
    const tab = event.target.closest(".tab");
    if (!tab) { return; }
    filter = tab.getAttribute("data-filter");
    paint();
});

paint();
