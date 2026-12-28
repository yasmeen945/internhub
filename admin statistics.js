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


/* ===== Data ===== */
const MONTHS = [
    { label: "Jan", value: 2 },
    { label: "Feb", value: 3 },
    { label: "Mar", value: 4 },
    { label: "Apr", value: 3 },
    { label: "May", value: 4 },
    { label: "Jun", value: 5 },
    { label: "Jul", value: 4 },
    { label: "Aug", value: 6 },
    { label: "Sep", value: 7 },
    { label: "Oct", value: 8 },
    { label: "Nov", value: 6 },
    { label: "Dec", value: 5 }
];

const SECTORS = [
    { name: "Software", value: 21, color: "#123b82" },
    { name: "Technology", value: 16, color: "#2f66c9" },
    { name: "Consulting", value: 11, color: "#ff8a00" },
    { name: "E-commerce", value: 6, color: "#0abf9a" },
    { name: "Telecom", value: 6, color: "#7c5cff" },
    { name: "Automotive", value: 6, color: "#ef5b5b" }
];

const SPECIALIZATIONS = [
    { name: "Backend", value: 22 },
    { name: "UI/UX Design", value: 18 },
    { name: "Frontend", value: 17 }
];

const LEVELS = [
    { name: "Advanced", value: 4, color: "green" },
    { name: "Intermediate", value: 5, color: "" },
    { name: "Beginner", value: 3, color: "orange" }
];


/* ===== Elements ===== */
const monthBars = document.getElementById("monthBars");
const monthSub = document.getElementById("monthSub");
const donut = document.getElementById("donut");
const donutLegend = document.getElementById("donutLegend");
const specBars = document.getElementById("specBars");
const levelBars = document.getElementById("levelBars");
const exportBtn = document.getElementById("exportBtn");
const rangeButtons = document.querySelectorAll(".range-btn");

let activeRange = 6;


/* ===== Monthly bars ===== */
function renderMonths() {

    const slice = MONTHS.slice(MONTHS.length - activeRange);
    const max = Math.max.apply(null, slice.map(function (m) { return m.value; }));

    monthBars.innerHTML = "";

    slice.forEach(function (month) {

        const col = document.createElement("div");
        col.className = "bar-col";

        const value = document.createElement("div");
        value.className = "bar-value";
        value.textContent = month.value;

        const track = document.createElement("div");
        track.className = "bar-track";

        const fill = document.createElement("div");
        fill.className = "bar-fill";
        fill.style.height = Math.round((month.value / max) * 100) + "%";

        track.appendChild(fill);

        const label = document.createElement("div");
        label.className = "bar-label";
        label.textContent = month.label;

        col.appendChild(value);
        col.appendChild(track);
        col.appendChild(label);

        monthBars.appendChild(col);

    });

    if (activeRange === 1) {
        monthSub.textContent = "December 2026";
    } else if (activeRange === 3) {
        monthSub.textContent = "October to December 2026";
    } else if (activeRange === 6) {
        monthSub.textContent = "Last 6 months";
    } else {
        monthSub.textContent = "January to December 2026";
    }

}


/* ===== Donut ===== */
function renderDonut() {

    const total = SECTORS.reduce(function (sum, item) { return sum + item.value; }, 0);
    const radius = 58;
    const circumference = 2 * Math.PI * radius;

    donut.innerHTML = "";

    const track = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    track.setAttribute("cx", "80");
    track.setAttribute("cy", "80");
    track.setAttribute("r", String(radius));
    track.setAttribute("fill", "none");
    track.setAttribute("class", "donut-track");
    track.setAttribute("stroke-width", "22");
    donut.appendChild(track);

    let offset = 0;

    SECTORS.forEach(function (item) {

        const length = (item.value / total) * circumference;

        const segment = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        segment.setAttribute("cx", "80");
        segment.setAttribute("cy", "80");
        segment.setAttribute("r", String(radius));
        segment.setAttribute("fill", "none");
        segment.setAttribute("stroke", item.color);
        segment.setAttribute("stroke-width", "22");
        segment.setAttribute("stroke-dasharray", length + " " + (circumference - length));
        segment.setAttribute("stroke-dashoffset", String(-offset));

        donut.appendChild(segment);

        offset += length;

    });

    const centerTop = document.createElementNS("http://www.w3.org/2000/svg", "text");
    centerTop.setAttribute("x", "80");
    centerTop.setAttribute("y", "76");
    centerTop.setAttribute("text-anchor", "middle");
    centerTop.setAttribute("transform", "rotate(90 80 80)");
    centerTop.setAttribute("class", "donut-total");
    centerTop.setAttribute("font-family", "Arial, sans-serif");
    centerTop.textContent = total;
    donut.appendChild(centerTop);

    const centerBottom = document.createElementNS("http://www.w3.org/2000/svg", "text");
    centerBottom.setAttribute("x", "80");
    centerBottom.setAttribute("y", "94");
    centerBottom.setAttribute("text-anchor", "middle");
    centerBottom.setAttribute("transform", "rotate(90 80 80)");
    centerBottom.setAttribute("class", "donut-sub");
    centerBottom.setAttribute("font-family", "Arial, sans-serif");
    centerBottom.textContent = "internships";
    donut.appendChild(centerBottom);

    donutLegend.innerHTML = "";

    SECTORS.forEach(function (item) {

        const row = document.createElement("div");
        row.className = "legend-row";

        const dot = document.createElement("span");
        dot.className = "legend-dot";
        dot.style.background = item.color;

        const name = document.createElement("span");
        name.textContent = item.name;

        const count = document.createElement("strong");
        count.textContent = item.value;

        const pct = document.createElement("span");
        pct.className = "legend-pct";
        pct.textContent = Math.round((item.value / total) * 100) + "%";

        row.appendChild(dot);
        row.appendChild(name);
        row.appendChild(count);
        row.appendChild(pct);

        donutLegend.appendChild(row);

    });

}


/* ===== Horizontal bars ===== */
function renderHBars(container, list) {

    const max = Math.max.apply(null, list.map(function (item) { return item.value; }));

    container.innerHTML = "";

    list.forEach(function (item) {

        const row = document.createElement("div");
        row.className = "hbar-row";

        const top = document.createElement("div");
        top.className = "hbar-top";

        const name = document.createElement("span");
        name.textContent = item.name;

        const value = document.createElement("strong");
        value.textContent = item.value;

        top.appendChild(name);
        top.appendChild(value);

        const track = document.createElement("div");
        track.className = "hbar-track";

        const fill = document.createElement("div");
        fill.className = "hbar-fill " + (item.color || "");
        fill.style.width = Math.round((item.value / max) * 100) + "%";

        track.appendChild(fill);

        row.appendChild(top);
        row.appendChild(track);

        container.appendChild(row);

    });

}


/* ===== Range buttons ===== */
rangeButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        rangeButtons.forEach(function (other) {
            other.classList.remove("active");
        });

        button.classList.add("active");
        activeRange = Number(button.getAttribute("data-range"));

        renderMonths();

    });

});


/* ===== Export ===== */
exportBtn.addEventListener("click", function () {

    const slice = MONTHS.slice(MONTHS.length - activeRange);
    const monthTotal = slice.reduce(function (sum, item) { return sum + item.value; }, 0);

    let csv = "InternHub statistics\n\n";
    csv += "Month,Applications\n";
    slice.forEach(function (month) {
        csv += month.label + "," + month.value + "\n";
    });
    csv += "Total," + monthTotal + "\n\n";

    csv += "Sector,Internships\n";
    SECTORS.forEach(function (item) {
        csv += item.name + "," + item.value + "\n";
    });

    csv += "\nSpecialization,Applications\n";
    SPECIALIZATIONS.forEach(function (item) {
        csv += item.name + "," + item.value + "\n";
    });

    csv += "\nSkill level,Students\n";
    LEVELS.forEach(function (item) {
        csv += item.name + "," + item.value + "\n";
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "internhub-statistics.csv";
    link.click();

    URL.revokeObjectURL(url);

});


renderMonths();
renderDonut();
renderHBars(specBars, SPECIALIZATIONS);
renderHBars(levelBars, LEVELS);

IH.requireRole("admin");
