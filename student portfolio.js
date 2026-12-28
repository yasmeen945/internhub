IHStudent.initShell();

const grid = document.getElementById("pfGrid");
const modal = document.getElementById("projectModal");
const errorBox = document.getElementById("pError");

function paint() {
    const certs = IHStudent.completedTasks();
    const projects = IHStudent.projects();

    let html = certs.map(function (t) {
        return '<div class="pf-card">' +
            '<div class="pf-top"><div class="pf-icon">🏅</div><span class="badge done">Certified</span></div>' +
            '<h3>' + t.title + '</h3>' +
            '<p>' + t.company + ' • Rated ' + t.rating + '/5 • ' + t.hours + ' hours</p>' +
            '<p class="hint">Earned ' + t.done + '</p>' +
        '</div>';
    }).join("");

    html += projects.map(function (p) {
        return '<div class="pf-card">' +
            '<div class="pf-top"><div class="pf-icon">📁</div>' +
                '<button class="btn-danger btn-small" type="button" data-remove="' + p.id + '">Remove</button>' +
            '</div>' +
            '<h3>' + p.title + '</h3>' +
            (p.about ? '<p>' + p.about + '</p>' : '') +
            (p.link ? '<a class="pf-link" href="' + p.link + '" target="_blank" rel="noopener">' + p.link + '</a>' : '') +
            '<p class="hint">Added ' + p.date + '</p>' +
        '</div>';
    }).join("");

    if (!certs.length && !projects.length) {
        html = '<div class="empty-box"><b>Your portfolio is empty</b>Finish a task to earn your first certificate, or add a project.</div>';
    }

    grid.innerHTML = html;
}

function openModal() {
    document.getElementById("pTitle").value = "";
    document.getElementById("pLink").value = "";
    document.getElementById("pAbout").value = "";
    errorBox.textContent = "";
    modal.hidden = false;
    document.getElementById("pTitle").focus();
}

function closeModal() {
    modal.hidden = true;
}

document.getElementById("addProjectBtn").addEventListener("click", openModal);
document.getElementById("closeProject").addEventListener("click", closeModal);
document.getElementById("cancelProject").addEventListener("click", closeModal);

modal.addEventListener("click", function (event) {
    if (event.target === modal) { closeModal(); }
});

document.getElementById("saveProject").addEventListener("click", function () {
    const title = document.getElementById("pTitle").value.trim();
    const link = document.getElementById("pLink").value.trim();
    const about = document.getElementById("pAbout").value.trim();

    if (!title) {
        errorBox.textContent = "Please write the project title.";
        return;
    }
    if (link && !/^https?:\/\//i.test(link)) {
        errorBox.textContent = "The link must start with http:// or https://";
        return;
    }

    IHStudent.addProject({ title: title, link: link, about: about });
    closeModal();
    IHStudent.toast("Project added to your portfolio");
    paint();
});

grid.addEventListener("click", function (event) {
    const btn = event.target.closest("[data-remove]");
    if (!btn) { return; }
    if (!confirm("Remove this project?")) { return; }
    IHStudent.removeProject(btn.getAttribute("data-remove"));
    IHStudent.toast("Project removed");
    paint();
});

paint();
