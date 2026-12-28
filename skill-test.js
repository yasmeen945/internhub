const user = IH.requireRole("student");

if (localStorage.getItem("darkMode") === "on") {
    document.body.classList.add("dark");
}

const TESTS = {
    "Frontend": [
        { q: "Which HTML tag creates a hyperlink?", o: ["<link>", "<a>", "<href>", "<url>"], a: 1 },
        { q: "Which CSS property changes the color of text?", o: ["font-color", "text-style", "color", "fgcolor"], a: 2 },
        { q: "Which JavaScript keyword declares a block-scoped variable that can be reassigned?", o: ["var", "let", "const", "def"], a: 1 },
        { q: "In React, which hook keeps state inside a function component?", o: ["useState", "useFetch", "useRender", "useStyle"], a: 0 },
        { q: "Which CSS layout module is designed for one-dimensional layouts?", o: ["Float", "Table", "Flexbox", "Position"], a: 2 }
    ],
    "Backend": [
        { q: "Which HTTP method is normally used to create a new resource?", o: ["GET", "POST", "DELETE", "HEAD"], a: 1 },
        { q: "What does the SQL SELECT statement do?", o: ["Deletes rows", "Creates a table", "Reads data", "Drops a database"], a: 2 },
        { q: "Which HTTP status code means \"Not Found\"?", o: ["200", "301", "500", "404"], a: 3 },
        { q: "What is a primary key in a database table?", o: ["A column that uniquely identifies each row", "The database password", "Always the first column", "A backup copy"], a: 0 },
        { q: "What is Node.js?", o: ["A CSS framework", "A JavaScript runtime outside the browser", "A database", "A web browser"], a: 1 }
    ],
    "UI/UX Design": [
        { q: "What is a wireframe?", o: ["A low-fidelity sketch of a layout", "The final code of a page", "A color palette", "A logo file"], a: 0 },
        { q: "Which tool is widely used for UI design and prototyping?", o: ["Excel", "Figma", "Git", "Notepad"], a: 1 },
        { q: "What does good color contrast mainly improve?", o: ["Server speed", "File size", "Readability", "SEO ranking"], a: 2 },
        { q: "Which method asks real users to perform tasks on a product?", o: ["Code review", "Load testing", "A/B billing", "Usability testing"], a: 3 },
        { q: "What is a persona?", o: ["A fictional profile representing a target user", "A type of font", "A bug report", "A database table"], a: 0 }
    ],
    "Data Analysis": [
        { q: "Which SQL clause filters the rows that come back?", o: ["ORDER BY", "WHERE", "GROUP BY", "LIMIT"], a: 1 },
        { q: "Which chart best compares values between categories?", o: ["Bar chart", "Line chart", "Pie chart", "Scatter plot"], a: 0 },
        { q: "What is an outlier in a data set?", o: ["The average value", "A value far from the rest of the data", "The most repeated value", "A missing value"], a: 1 },
        { q: "Which measure is affected most by extreme values?", o: ["Median", "Mode", "Mean", "Range of the middle 50%"], a: 2 },
        { q: "What does a pivot table do?", o: ["Deletes duplicate rows", "Summarises data by grouping it", "Draws a chart automatically", "Connects to a database"], a: 1 }
    ]
};

const TRACKS = [
    { name: "Frontend", icon: "💻", about: "HTML, CSS, JavaScript and layout" },
    { name: "Backend", icon: "🗄", about: "APIs, databases and servers" },
    { name: "UI/UX Design", icon: "🎨", about: "Wireframes, usability and design tools" },
    { name: "Data Analysis", icon: "📊", about: "SQL, charts and reading data" }
];

const chooser = document.getElementById("chooser");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");
const tracksBox = document.getElementById("tracks");
const lastResult = document.getElementById("lastResult");

const el = function (id) { return document.getElementById(id); };

let track = null;
let questions = [];
let index = 0;
let score = 0;
let picked = -1;

// ---------- شاشة الاختيار ----------
if (user && user.level) {
    lastResult.textContent = "Last result: " + user.level + (user.testTrack ? " in " + user.testTrack : "") + ". You can try any other track.";
}

tracksBox.innerHTML = TRACKS.map(function (item) {
    return '<div class="track-card">' +
        '<div class="track-icon">' + item.icon + '</div>' +
        '<div class="track-text"><h3>' + item.name + '</h3><p>' + item.about + ' • ' + TESTS[item.name].length + ' questions</p></div>' +
        '<button class="track-btn" type="button" data-track="' + item.name + '">Start test</button>' +
    '</div>';
}).join("");

tracksBox.addEventListener("click", function (event) {
    const btn = event.target.closest("[data-track]");
    if (!btn) { return; }
    startTrack(btn.getAttribute("data-track"));
});

function startTrack(name) {
    track = name;
    questions = TESTS[name];
    index = 0;
    score = 0;
    chooser.hidden = true;
    result.hidden = true;
    quiz.hidden = false;
    show();
}

// ---------- الاختبار ----------
function show() {
    const item = questions[index];
    picked = -1;
    el("nextBtn").disabled = true;
    el("nextBtn").textContent = index === questions.length - 1 ? "Finish" : "Next";
    el("trackName").textContent = "SKILL TEST · " + track.toUpperCase();
    el("count").textContent = "Question " + (index + 1) + " of " + questions.length;
    el("bar").style.width = (index / questions.length * 100) + "%";
    el("question").textContent = item.q;

    const box = el("options");
    box.innerHTML = "";
    item.o.forEach(function (text, i) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "option";
        b.textContent = text;
        b.addEventListener("click", function () {
            picked = i;
            box.querySelectorAll(".option").forEach(function (x) { x.classList.remove("selected"); });
            b.classList.add("selected");
            el("nextBtn").disabled = false;
        });
        box.appendChild(b);
    });
}

function finish() {
    const level = score >= 5 ? "Advanced" : score >= 3 ? "Intermediate" : "Beginner";
    IH.update({ level: level, testScore: score, testTrack: track });

    quiz.hidden = true;
    result.hidden = false;
    el("level").textContent = level;
    el("scoreText").textContent = "You answered " + score + " of " + questions.length + " correctly in " + track + ".";
}

el("nextBtn").addEventListener("click", function () {
    if (picked === -1) { return; }
    if (picked === questions[index].a) { score++; }
    index++;
    if (index < questions.length) { show(); } else { finish(); }
});

// ---------- النتيجة ----------
el("anotherBtn").addEventListener("click", function () {
    result.hidden = true;
    quiz.hidden = true;
    chooser.hidden = false;
    if (user) {
        const fresh = IH.current();
        if (fresh && fresh.level) {
            lastResult.textContent = "Last result: " + fresh.level + (fresh.testTrack ? " in " + fresh.testTrack : "") + ". You can try any other track.";
        }
    }
});

el("againBtn").addEventListener("click", function () {
    startTrack(track);
});
