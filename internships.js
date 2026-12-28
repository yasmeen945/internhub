(function () {
    const cards = document.getElementById("cards");
    const search = document.getElementById("search");
    const field = document.getElementById("field");
    const place = document.getElementById("location");
    const type = document.getElementById("type");

    // لوجو الشركة من data.js
    const logoOf = name => {
        const found = companies.find(c => c[0] === name);
        return found ? found[3] : "";
    };


    // بنملا القوايم من البيانات
    [[field, 3], [place, 5], [type, 6]].forEach(([select, i]) => {
        [...new Set(jobs.map(job => job[i]))].sort().forEach(v => select.add(new Option(v, v)));
    });

    function showJobs() {
        const text = search.value.trim().toLowerCase();
        const list = jobs.filter(([title, company, , jobField, skills, city, jobType]) =>
            `${title} ${company} ${skills}`.toLowerCase().includes(text) &&
            (!field.value || jobField === field.value) &&
            (!place.value || city === place.value) &&
            (!type.value || jobType === type.value));

        cards.innerHTML = list.map(([title, company, short, jobField, skills, city, jobType, months, match]) => {
            const detailUrl = `internship.html?t=${encodeURIComponent(title)}&c=${encodeURIComponent(company)}`;
            const applied = IHUI.hasApplied(title, company);
            return `
            <div class="internship-card">
                <div class="card-top">
                    <div class="company-logo" style="width: 116px; height: 66px; padding: 8px; background-color: #ffffff; border: 1px solid #e4ebf7; border-radius: 10px;">${logoOf(company)
                        ? `<img src="${logoOf(company)}" alt="${company}" style="max-width: 100%; max-height: 100%; object-fit: contain;">`
                        : short}</div>
                    <span class="favorite" data-key="${jobKey(title, company)}">♡</span>
                </div>
                <h3>${title}</h3>
                <p class="company-name">${company}</p>
                <p class="details">📍 ${IHUI.t("city", city)} &nbsp; 💼 ${IHUI.t("type", jobType)} &nbsp; ◷ ${months} ${IHUI.L("Months", "شهور")}</p>
                <div class="tags">${skills.split(", ").map(s => `<span>${s}</span>`).join("")}</div>
                <span class="match">⭐ ${match}% ${IHUI.L("Match", "تطابق")}</span>
                <div class="card-actions">
                    <a class="view-details" href="${detailUrl}">${IHUI.L("View Details", "عرض التفاصيل")}</a>
                    <a class="apply-now${applied ? " applied" : ""}" href="#" data-title="${title}" data-company="${company}" data-short="${short}" data-city="${city}">${applied ? IHUI.L("Applied ✓", "تم التقديم ✓") : IHUI.L("Apply Now", "قدّم دلوقتي")}</a>
                </div>
            </div>`;
        }).join("");

        cards.querySelectorAll(".favorite").forEach(el => paintHeart(el, el.dataset.key));

        document.getElementById("count").textContent = list.length
            ? IHUI.L(`Showing ${list.length} internships`, `بنعرض ${list.length} تدريب`)
            : IHUI.L("No internships found.", "مفيش تدريبات مطابقة.");
    }

    cards.addEventListener("click", event => {
        const target = event.target;

        if (target.classList.contains("favorite")) {
            toggleSaved(target.dataset.key);
            paintHeart(target, target.dataset.key);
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

    document.querySelector(".filters").addEventListener("input", showJobs);
    document.addEventListener("ih:lang", showJobs);
    showJobs();
})();