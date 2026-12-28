const companyName = new URLSearchParams(location.search).get("name");
const info = companies.find(c => c[0] === companyName);
const list = jobs.filter(job => info && job[1] === companyName);
const logoBox = document.getElementById("companyLogo");
const logo = info ? info[3] : "";

// رقم تكبير اللوجو اللي فوق لكل شركة
const sizes = {
    "Microsoft": 1.6, "Google": 1.5, "Amazon": 1.6, "Adobe": 1.7,
    "Meta": 1.7, "PwC": 1.6, "Accenture": 1.7, "TechNova": 2.2
};

if (info) {
    const [name, field, city] = info;
    document.title = name + " Internships - Intern Hub";
    logoBox.innerHTML = logo
        ? `<img src="${logo}" alt="${name}" style="transform: scale(${sizes[name] || 1})">`
        : name;
    document.getElementById("companyName").textContent = name + " Internships";
    document.getElementById("companyInfo").textContent = field + " · " + city;
} else {
    logoBox.style.display = "none";
    document.getElementById("companyName").textContent = "Company not found";
}

document.getElementById("count").textContent =
    list.length ? `Showing ${list.length} internships` : "No internships available right now.";

const cards = document.getElementById("cards");
cards.innerHTML = list.map(([title, company, short, field, skills, place, type, months, match]) => {
    const detailUrl = `internship.html?t=${encodeURIComponent(title)}&c=${encodeURIComponent(company)}`;
    const applied = IHUI.hasApplied(title, company);
    return `
    <div class="internship-card">
        <div class="card-top">
            <div class="company-logo">${logo
                ? `<img src="${logo}" alt="${company}" style="width: 90%; height: 90%; object-fit: contain">`
                : short}</div>
            <span class="favorite">♡</span>
        </div>
        <h3>${title}</h3>
        <p class="company-name">${company}</p>
        <p class="details">📍 ${IHUI.t("city", place)} &nbsp; 💼 ${IHUI.t("type", type)} &nbsp; ◷ ${months} ${IHUI.L("Months", "شهور")}</p>
        <div class="tags">${skills.split(", ").map(s => `<span>${s}</span>`).join("")}</div>
        <span class="match">⭐ ${match}% ${IHUI.L("Match", "تطابق")}</span>
        <div class="card-actions">
            <a class="view-details" href="${detailUrl}">${IHUI.L("View Details", "عرض التفاصيل")}</a>
            <a class="apply-now${applied ? " applied" : ""}" href="#" data-title="${title}" data-company="${company}" data-short="${short}" data-city="${place}">${applied ? IHUI.L("Applied ✓", "تم التقديم ✓") : IHUI.L("Apply Now", "قدّم دلوقتي")}</a>
        </div>
    </div>`;
}).join("");

cards.addEventListener("click", event => {
    const target = event.target;

    if (target.classList.contains("favorite")) {
        target.textContent = target.textContent === "♡" ? "♥" : "♡";
        return;
    }

    const applyLink = target.closest(".apply-now");

    if (applyLink) {
        event.preventDefault();
        IHUI.apply({
            role: applyLink.dataset.title,
            company: applyLink.dataset.company,
            short: applyLink.dataset.short,
            city: applyLink.dataset.city
        }).then(function (result) {
            if (result === "ok") {
                applyLink.classList.add("applied");
                applyLink.textContent = IHUI.L("Applied ✓", "تم التقديم ✓");
            }
        });
    }
});