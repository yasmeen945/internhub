const logoutButton = document.querySelector("#logoutBtn");

if (logoutButton) {

    logoutButton.addEventListener("click", function (event) {

        event.preventDefault();

        if (confirm("Are you sure you want to log out?")) {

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


const INTERNSHIPS = [
    { company: "TechNova", title: "Frontend Developer", spec: "Frontend", skills: "HTML, CSS, JavaScript", location: "Cairo", type: "Hybrid", months: 3, status: "Pending" },
    { company: "DevWave", title: "React Developer", spec: "Frontend", skills: "React, JavaScript", location: "Remote", type: "Remote", months: 3, status: "Pending" },
    { company: "CodeCraft", title: "Web Developer", spec: "Frontend", skills: "HTML, CSS, PHP", location: "Cairo", type: "On-site", months: 4, status: "Pending" },
    { company: "Amazon", title: "Frontend Developer Intern", spec: "Frontend", skills: "HTML, CSS, JavaScript, React", location: "Cairo", type: "Hybrid", months: 3, status: "Pending" },
    { company: "Accenture", title: "Backend Developer Intern", spec: "Backend", skills: "Java, Python, SQL, Node.js", location: "Remote", type: "Remote", months: 3, status: "Pending" },
    { company: "Adobe", title: "UI/UX Design Intern", spec: "UI/UX Design", skills: "Figma, UX, Prototyping", location: "Remote", type: "Remote", months: 3, status: "Approved" },
    { company: "Meta", title: "React Intern", spec: "Frontend", skills: "React, JavaScript", location: "Remote", type: "Remote", months: 3, status: "Approved" },
    { company: "Google", title: "Web Developer Intern", spec: "Frontend", skills: "HTML, CSS, TypeScript", location: "Remote", type: "Remote", months: 3, status: "Approved" },
    { company: "Microsoft", title: "Software Engineer Intern", spec: "Backend", skills: "C#, .NET, SQL", location: "Cairo", type: "Hybrid", months: 3, status: "Approved" },
    { company: "Adobe", title: "UI Design Intern", spec: "UI/UX Design", skills: "Figma, Adobe XD", location: "Remote", type: "Remote", months: 3, status: "Approved" },
    { company: "Amazon", title: "Software Development Intern", spec: "Backend", skills: "Java, Data Structures", location: "Cairo", type: "Hybrid", months: 6, status: "Approved" },
    { company: "Accenture", title: "Full Stack Intern", spec: "Backend", skills: "Node.js, React, MongoDB", location: "Remote", type: "Remote", months: 6, status: "Approved" },
    { company: "Valeo", title: "Embedded Software Intern", spec: "Embedded Systems", skills: "C, Microcontrollers", location: "Giza", type: "On-site", months: 6, status: "Approved" },
    { company: "PwC", title: "Data Analyst Intern", spec: "Data Analysis", skills: "Excel, SQL, Power BI", location: "Cairo", type: "On-site", months: 4, status: "Approved" },
    { company: "Oracle", title: "Database Intern", spec: "Backend", skills: "SQL, PL/SQL", location: "Cairo", type: "On-site", months: 3, status: "Approved" },
    { company: "Oracle", title: "Backend Intern", spec: "Backend", skills: "Node.js, Express, MongoDB", location: "Cairo", type: "Hybrid", months: 3, status: "Approved" },
    { company: "Google", title: "Machine Learning Intern", spec: "AI", skills: "Python, TensorFlow", location: "Remote", type: "Remote", months: 6, status: "Approved" },
    { company: "IBM", title: "Data Engineer Intern", spec: "Data Analysis", skills: "Python, SQL, ETL", location: "Cairo", type: "Hybrid", months: 4, status: "Approved" },
    { company: "Oracle", title: "Java Developer Intern", spec: "Backend", skills: "Java, Spring, REST", location: "Cairo", type: "Hybrid", months: 3, status: "Approved" },
    { company: "Meta", title: "AI Research Intern", spec: "AI", skills: "Python, PyTorch", location: "Remote", type: "Remote", months: 6, status: "Approved" },
    { company: "Accenture", title: "Consulting Intern", spec: "Consulting", skills: "Analytics, Communication", location: "Remote", type: "Hybrid", months: 3, status: "Approved" },
    { company: "Microsoft", title: "Azure Cloud Intern", spec: "Cloud", skills: "Azure, Linux, DevOps", location: "Cairo", type: "On-site", months: 4, status: "Approved" },
    { company: "Adobe", title: "Frontend Intern", spec: "Frontend", skills: "JavaScript, React, CSS", location: "Remote", type: "Remote", months: 4, status: "Approved" },
    { company: "Vodafone", title: "Network Engineer Intern", spec: "Cyber Security", skills: "Networking, CCNA", location: "Giza", type: "On-site", months: 3, status: "Approved" },
    { company: "Vodafone", title: "Flutter Intern", spec: "Mobile", skills: "Flutter, Dart", location: "Giza", type: "Hybrid", months: 3, status: "Approved" },
    { company: "Google", title: "Cloud Engineer Intern", spec: "Cloud", skills: "GCP, Docker, Linux", location: "Remote", type: "Remote", months: 4, status: "Approved" },
    { company: "IBM", title: "AI Engineer Intern", spec: "AI", skills: "Python, Machine Learning", location: "Cairo", type: "On-site", months: 3, status: "Approved" },
    { company: "Valeo", title: "C++ Developer Intern", spec: "Backend", skills: "C++, OOP, Git", location: "Giza", type: "Hybrid", months: 3, status: "Approved" },
    { company: "PwC", title: "Management Consulting Intern", spec: "Consulting", skills: "Analytics, Presentation", location: "Cairo", type: "Hybrid", months: 3, status: "Approved" },
    { company: "Valeo", title: "React Developer Intern", spec: "Frontend", skills: "HTML, CSS, React", location: "Giza", type: "Hybrid", months: 3, status: "Approved" },
    { company: "Microsoft", title: "Data Science Intern", spec: "Data Analysis", skills: "Python, SQL, Statistics", location: "Remote", type: "Remote", months: 3, status: "Approved" },
    { company: "Amazon", title: "Cloud Support Intern", spec: "Cloud", skills: "AWS, Linux, Networking", location: "Cairo", type: "On-site", months: 3, status: "Approved" },
    { company: "Meta", title: "Data Analytics Intern", spec: "Data Analysis", skills: "SQL, Python, Dashboards", location: "Remote", type: "Remote", months: 3, status: "Approved" },
    { company: "Valeo", title: "Computer Vision Intern", spec: "AI", skills: "Python, OpenCV", location: "Giza", type: "Hybrid", months: 4, status: "Approved" },
    { company: "Amazon", title: "Business Analyst Intern", spec: "Data Analysis", skills: "Excel, SQL, Tableau", location: "Cairo", type: "On-site", months: 3, status: "Approved" },
    { company: "Oracle", title: "Cloud Intern", spec: "Cloud", skills: "Cloud, Linux, DevOps", location: "Remote", type: "Remote", months: 4, status: "Approved" },
    { company: "Vodafone", title: "Mobile App Intern", spec: "Mobile", skills: "Flutter, APIs", location: "Giza", type: "Hybrid", months: 3, status: "Approved" },
    { company: "Microsoft", title: "UI/UX Intern", spec: "UI/UX Design", skills: "Figma, Prototyping", location: "Cairo", type: "On-site", months: 2, status: "Approved" },
    { company: "Microsoft", title: "Cyber Security Intern", spec: "Cyber Security", skills: "Networking, Security", location: "Cairo", type: "Hybrid", months: 6, status: "Approved" },
    { company: "Meta", title: "Android Developer Intern", spec: "Mobile", skills: "Kotlin, Android", location: "Remote", type: "Remote", months: 4, status: "Approved" },
    { company: "Accenture", title: "Automation Testing Intern", spec: "QA Testing", skills: "Selenium, Python", location: "Remote", type: "Remote", months: 3, status: "Approved" },
    { company: "Google", title: "Mobile Developer Intern", spec: "Mobile", skills: "Flutter, Dart, Firebase", location: "Remote", type: "Remote", months: 3, status: "Approved" },
    { company: "IBM", title: "DevOps Intern", spec: "Cloud", skills: "Docker, Kubernetes, Git", location: "Cairo", type: "Hybrid", months: 3, status: "Approved" },
    { company: "Vodafone", title: "Business Intelligence Intern", spec: "Data Analysis", skills: "Power BI, SQL, Excel", location: "Giza", type: "On-site", months: 3, status: "Approved" },
    { company: "PwC", title: "Cyber Risk Intern", spec: "Cyber Security", skills: "Risk, Security", location: "Cairo", type: "Hybrid", months: 4, status: "Approved" },
    { company: "Adobe", title: "Graphic Design Intern", spec: "UI/UX Design", skills: "Photoshop, Illustrator", location: "Remote", type: "Remote", months: 3, status: "Approved" },
    { company: "Accenture", title: "Salesforce Intern", spec: "Cloud", skills: "Salesforce, CRM", location: "Remote", type: "Remote", months: 3, status: "Approved" },
    { company: "Microsoft", title: "Product Design Intern", spec: "UI/UX Design", skills: "Figma, UX Research", location: "Cairo", type: "Hybrid", months: 2, status: "Approved" },
    { company: "IBM", title: "Security Analyst Intern", spec: "Cyber Security", skills: "SIEM, Networking", location: "Cairo", type: "On-site", months: 6, status: "Approved" },
    { company: "Vodafone", title: "Digital Marketing Intern", spec: "Marketing", skills: "SEO, Content, Social Media", location: "Giza", type: "Hybrid", months: 2, status: "Approved" },
    { company: "Oracle", title: "ERP Consultant Intern", spec: "Consulting", skills: "ERP, Communication", location: "Cairo", type: "Hybrid", months: 3, status: "Approved" },
    { company: "Meta", title: "Social Media Intern", spec: "Marketing", skills: "Content, Analytics", location: "Remote", type: "Remote", months: 3, status: "Approved" },
    { company: "Accenture", title: "Project Management Intern", spec: "Consulting", skills: "Agile, Scrum, Jira", location: "Remote", type: "Remote", months: 3, status: "Approved" },
    { company: "Amazon", title: "E-commerce Marketing Intern", spec: "Marketing", skills: "SEO, Ads, Content", location: "Cairo", type: "Hybrid", months: 2, status: "Approved" },
    { company: "Valeo", title: "QA Testing Intern", spec: "QA Testing", skills: "Manual Testing, Selenium", location: "Giza", type: "On-site", months: 3, status: "Approved" },
    { company: "IBM", title: "Software Testing Intern", spec: "QA Testing", skills: "Manual Testing, Jira", location: "Cairo", type: "On-site", months: 3, status: "Approved" },
    { company: "Google", title: "UX Research Intern", spec: "UI/UX Design", skills: "User Testing, Surveys", location: "Remote", type: "Remote", months: 3, status: "Approved" },
    { company: "Adobe", title: "Product Testing Intern", spec: "QA Testing", skills: "Test Cases, Bug Reports", location: "Remote", type: "Remote", months: 3, status: "Approved" },
    { company: "PwC", title: "Audit Intern", spec: "Finance", skills: "Accounting, Excel", location: "Cairo", type: "On-site", months: 3, status: "Approved" },
    { company: "Amazon", title: "QA Engineer Intern", spec: "QA Testing", skills: "Selenium, Java", location: "Remote", type: "Remote", months: 3, status: "Approved" },
    { company: "IBM", title: "IT Consulting Intern", spec: "Consulting", skills: "Analysis, Presentation", location: "Remote", type: "Remote", months: 3, status: "Approved" },
    { company: "Vodafone", title: "Customer Experience Intern", spec: "Consulting", skills: "Communication, CRM", location: "Giza", type: "Hybrid", months: 2, status: "Approved" },
    { company: "Oracle", title: "Technical Support Intern", spec: "Cloud", skills: "Troubleshooting, Linux", location: "Cairo", type: "On-site", months: 2, status: "Approved" },
    { company: "Adobe", title: "Video Editing Intern", spec: "Marketing", skills: "Premiere Pro, After Effects", location: "Remote", type: "Remote", months: 2, status: "Approved" },
    { company: "Valeo", title: "Hardware Intern", spec: "Embedded Systems", skills: "Electronics, PCB Design", location: "Giza", type: "On-site", months: 3, status: "Rejected" },
    { company: "PwC", title: "Tax Intern", spec: "Finance", skills: "Tax, Research, Excel", location: "Cairo", type: "Hybrid", months: 3, status: "Rejected" }
];


let currentInternship = null;

const body = document.getElementById("internshipsBody");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const typeFilter = document.getElementById("typeFilter");
const exportBtn = document.getElementById("exportBtn");
const tableNote = document.getElementById("tableNote");

const statTotal = document.getElementById("statTotal");
const statPending = document.getElementById("statPending");
const statApproved = document.getElementById("statApproved");
const statRejected = document.getElementById("statRejected");

const modal = document.getElementById("internshipModal");
const modalTitle = document.getElementById("modalTitle");
const modalCompany = document.getElementById("modalCompany");
const modalSpec = document.getElementById("modalSpec");
const modalSkills = document.getElementById("modalSkills");
const modalLocation = document.getElementById("modalLocation");
const modalType = document.getElementById("modalType");
const modalDuration = document.getElementById("modalDuration");
const modalStatus = document.getElementById("modalStatus");
const modalActions = document.getElementById("modalActions");
const modalApprove = document.getElementById("modalApprove");
const modalReject = document.getElementById("modalReject");
const modalClose = document.getElementById("modalClose");


function statusClass(status) {
    if (status === "Pending") { return "status pending"; }
    if (status === "Approved") { return "status approved-status"; }
    return "status rejected-status";
}


function filteredInternships() {

    const term = searchInput.value.trim().toLowerCase();
    const status = statusFilter.value;
    const type = typeFilter.value;

    return INTERNSHIPS.filter(function (item) {

        const matchesTerm = term === "" ||
            item.company.toLowerCase().indexOf(term) > -1 ||
            item.title.toLowerCase().indexOf(term) > -1 ||
            item.spec.toLowerCase().indexOf(term) > -1;

        const matchesStatus = status === "all" || item.status === status;
        const matchesType = type === "all" || item.type === type;

        return matchesTerm && matchesStatus && matchesType;

    });

}


function renderStats() {

    let pending = 0, approved = 0, rejected = 0;

    INTERNSHIPS.forEach(function (item) {
        if (item.status === "Pending") { pending++; }
        else if (item.status === "Approved") { approved++; }
        else { rejected++; }
    });

    statTotal.textContent = INTERNSHIPS.length;
    statPending.textContent = pending;
    statApproved.textContent = approved;
    statRejected.textContent = rejected;

}


function render() {

    const list = filteredInternships();

    body.innerHTML = "";

    if (list.length === 0) {

        const row = document.createElement("tr");
        row.className = "empty-row";
        row.innerHTML = "<td colspan=\"8\">No internships match your search.</td>";
        body.appendChild(row);
        tableNote.textContent = "Showing 0 of " + INTERNSHIPS.length + " internships";
        return;

    }

    list.forEach(function (item) {

        const row = document.createElement("tr");

        const company = document.createElement("td");
        company.innerHTML = "<strong>" + item.company + "</strong>";

        const title = document.createElement("td");
        title.textContent = item.title;

        const spec = document.createElement("td");
        spec.textContent = item.spec;

        const location = document.createElement("td");
        location.textContent = item.location;

        const type = document.createElement("td");
        type.textContent = item.type;

        const duration = document.createElement("td");
        duration.textContent = item.months + " months";

        const status = document.createElement("td");
        const badge = document.createElement("span");
        badge.className = statusClass(item.status);
        badge.textContent = item.status;
        status.appendChild(badge);

        const actions = document.createElement("td");
        const actionsBox = document.createElement("div");
        actionsBox.className = "row-actions";

        const viewBtn = document.createElement("button");
        viewBtn.className = "action-btn btn-view";
        viewBtn.textContent = "View";
        viewBtn.addEventListener("click", function () {
            openModal(item);
        });
        actionsBox.appendChild(viewBtn);

        if (item.status === "Pending") {

            const approveBtn = document.createElement("button");
            approveBtn.className = "action-btn btn-activate";
            approveBtn.textContent = "Approve";
            approveBtn.addEventListener("click", function () {
                setStatus(item, "Approved");
            });
            actionsBox.appendChild(approveBtn);

            const rejectBtn = document.createElement("button");
            rejectBtn.className = "action-btn btn-suspend";
            rejectBtn.textContent = "Reject";
            rejectBtn.addEventListener("click", function () {
                setStatus(item, "Rejected");
            });
            actionsBox.appendChild(rejectBtn);

        }

        actions.appendChild(actionsBox);

        row.appendChild(company);
        row.appendChild(title);
        row.appendChild(spec);
        row.appendChild(location);
        row.appendChild(type);
        row.appendChild(duration);
        row.appendChild(status);
        row.appendChild(actions);

        body.appendChild(row);

    });

    tableNote.textContent = "Showing " + list.length + " of " + INTERNSHIPS.length + " internships";

}


function setStatus(item, status) {

    item.status = status;
    renderStats();
    render();

    if (currentInternship === item) {
        fillModal(item);
    }

}


function fillModal(item) {

    modalTitle.textContent = item.title;
    modalCompany.textContent = item.company;
    modalSpec.textContent = item.spec;
    modalSkills.textContent = item.skills || "-";
    modalLocation.textContent = item.location;
    modalType.textContent = item.type;
    modalDuration.textContent = item.months + " months";
    modalStatus.textContent = item.status;

    modalActions.style.display = item.status === "Pending" ? "flex" : "none";

}


function openModal(item) {

    currentInternship = item;
    fillModal(item);
    modal.classList.add("open");

}


function closeModal() {
    modal.classList.remove("open");
    currentInternship = null;
}


modalApprove.addEventListener("click", function () {
    if (currentInternship) { setStatus(currentInternship, "Approved"); }
});

modalReject.addEventListener("click", function () {
    if (currentInternship) { setStatus(currentInternship, "Rejected"); }
});

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", function (event) {
    if (event.target === modal) { closeModal(); }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") { closeModal(); }
});


searchInput.addEventListener("input", render);
statusFilter.addEventListener("change", render);
typeFilter.addEventListener("change", render);


exportBtn.addEventListener("click", function () {

    const list = filteredInternships();

    let csv = "Company,Internship,Specialty,Location,Type,Duration,Status\n";

    list.forEach(function (item) {
        csv += [item.company, item.title, item.spec, item.location, item.type, item.months + " months", item.status]
            .map(function (value) { return '"' + String(value).replace(/"/g, '""') + '"'; })
            .join(",") + "\n";
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "internhub-internships.csv";
    link.click();

    URL.revokeObjectURL(url);

});


renderStats();
render();

IH.requireRole("admin");
