const grid = document.getElementById("companyGrid");
const search = document.getElementById("search");
const industry = document.getElementById("industry");
const place = document.getElementById("location");

[[industry, 1], [place, 2]].forEach(([select, i]) => {
    [...new Set(companies.map(c => c[i]))].sort().forEach(v => select.add(new Option(v, v)));
});

function showCompanies() {
    const text = search.value.trim().toLowerCase();
    const list = companies.filter(([name, field, city]) =>
        name.toLowerCase().includes(text) &&
        (!industry.value || field === industry.value) &&
        (!place.value || city === place.value));

    grid.innerHTML = list.map(([name, field, city, logo]) => `
        <div class="company-card">
            <div class="company-pic">${logo ? `<img src="${logo}" alt="${name}">` : name}</div>
            <h3>${name}</h3>
            <p>${IHUI.t("sector", field)}</p>
            <p>📍 ${IHUI.t("city", city)}</p>
            <a href="company.html?name=${encodeURIComponent(name)}">${IHUI.L("View Internships", "شوف التدريبات")}</a>
        </div>`).join("");

    document.getElementById("count").textContent = list.length
        ? IHUI.L(`Showing ${list.length} companies`, `بنعرض ${list.length} شركة`)
        : IHUI.L("No companies found. Try changing the filters.", "مفيش شركات مطابقة. جرّبي تغيّري الفلاتر.");
}

document.querySelector(".filters").addEventListener("input", showCompanies);
document.addEventListener("ih:lang", showCompanies);
showCompanies();