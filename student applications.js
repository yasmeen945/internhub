IHStudent.initShell();

let filter = "All";

const list = document.getElementById("appList");
const summary = document.getElementById("appSummary");

function badgeClass(status) {
    if (status === "Under Review") { return "pending"; }
    if (status === "Shortlisted") { return "accepted"; }
    if (status === "Rejected") { return "rejected"; }
    return "available";
}

function paint() {
    const all = IHStudent.apps();
    const shown = filter === "All" ? all : all.filter(function (a) { return a.status === filter; });

    summary.textContent = all.length + " applications in total";

    document.querySelectorAll("#appTabs .tab").forEach(function (tab) {
        tab.classList.toggle("active", tab.getAttribute("data-filter") === filter);
    });

    if (!shown.length) {
        list.innerHTML = '<div class="empty-box"><b>No applications here yet</b>Go to <a href="internships.html">Find Internships</a> and apply to the ones you like.</div>';
        return;
    }

    list.innerHTML = shown.map(function (a) {
        const canWithdraw = a.status !== "Rejected";
        return '<div class="list-row">' +
            '<div class="row-logo">' + a.short + '</div>' +
            '<div class="row-main"><h3>' + a.role + '</h3><p>' + a.company + ' • ' + a.city + ' • Applied ' + a.date + '</p></div>' +
            '<div class="row-side">' +
                '<span class="badge ' + badgeClass(a.status) + '">' + a.status + '</span>' +
                (canWithdraw ? '<button class="btn-ghost btn-small" type="button" data-withdraw="' + a.id + '">Withdraw</button>' : '') +
            '</div>' +
        '</div>';
    }).join("");
}

list.addEventListener("click", function (event) {
    const btn = event.target.closest("[data-withdraw]");
    if (!btn) { return; }
    if (!confirm("Withdraw this application?")) { return; }
    IHStudent.withdraw(btn.getAttribute("data-withdraw"));
    IHStudent.toast("Application withdrawn");
    paint();
});

document.getElementById("appTabs").addEventListener("click", function (event) {
    const tab = event.target.closest(".tab");
    if (!tab) { return; }
    filter = tab.getAttribute("data-filter");
    paint();
});

paint();
