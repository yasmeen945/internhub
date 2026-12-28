/* ============================================================
   InternHub - طبقة قاعدة البيانات (SQLite)
   الملف ده بيعمل الجداول وبيحط البيانات الأولية من data.js
   ============================================================ */

const fs = require("fs");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");
const bcrypt = require("bcryptjs");

const DATA_DIR = path.join(__dirname, "data");
if (!fs.existsSync(DATA_DIR)) { fs.mkdirSync(DATA_DIR); }

const DB_PATH = path.join(DATA_DIR, "internhub.db");
const db = new DatabaseSync(DB_PATH);
db.exec("PRAGMA journal_mode = WAL");

/* ---------- الجداول ---------- */
db.exec(`
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL,
    specialization TEXT,
    status TEXT NOT NULL DEFAULT 'Active',
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS profiles (
    email TEXT PRIMARY KEY,
    data TEXT NOT NULL DEFAULT '{}'
);

CREATE TABLE IF NOT EXISTS companies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    sector TEXT,
    city TEXT,
    logo TEXT,
    status TEXT NOT NULL DEFAULT 'Active'
);

CREATE TABLE IF NOT EXISTS jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    company TEXT NOT NULL,
    short TEXT,
    field TEXT,
    skills TEXT,
    city TEXT,
    type TEXT,
    months INTEGER,
    match INTEGER,
    company_email TEXT,
    status TEXT NOT NULL DEFAULT 'Active',
    UNIQUE(title, company)
);

CREATE TABLE IF NOT EXISTS applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL,
    job_key TEXT NOT NULL,
    role TEXT NOT NULL,
    company TEXT NOT NULL,
    short TEXT,
    city TEXT,
    date TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Under Review',
    UNIQUE(email, job_key)
);

CREATE TABLE IF NOT EXISTS saved (
    email TEXT NOT NULL,
    job_key TEXT NOT NULL,
    PRIMARY KEY (email, job_key)
);

CREATE TABLE IF NOT EXISTS notifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    role TEXT NOT NULL,
    icon TEXT,
    color TEXT,
    body TEXT NOT NULL,
    ago TEXT
);

CREATE TABLE IF NOT EXISTS store (
    email TEXT NOT NULL,
    key TEXT NOT NULL,
    value TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    PRIMARY KEY (email, key)
);
`);

/* ---------- قراءة data.js (الشركات والتدريبات) ---------- */
function readDataJs() {
    // data.js ملف للمتصفح، فبنحط stubs بسيطة عشان يشتغل في Node
    const src = fs.readFileSync(path.join(__dirname, "data.js"), "utf8");
    const noop = function () {};
    const stubDoc = {
        addEventListener: noop, getElementById: function () { return null; },
        querySelector: function () { return null; }, querySelectorAll: function () { return []; },
        createElement: function () { return { style: {}, classList: { add: noop, remove: noop, contains: function () { return false; } },
            appendChild: noop, addEventListener: noop }; },
        body: { classList: { add: noop, remove: noop }, appendChild: noop },
        head: { appendChild: noop }
    };
    const fn = new Function("document", "window", "localStorage",
        src + "\nreturn { companies: companies, jobs: jobs };");
    return fn(stubDoc, {}, { getItem: function () { return null; }, setItem: noop });
}

const DEMO_USERS = [
    { name: "Yasmeen", email: "student@internhub.com", password: "123456", role: "student", specialization: "Frontend" },
    { name: "TechNova Inc.", email: "company@internhub.com", password: "123456", role: "company", specialization: "" },
    { name: "Admin", email: "admin@internhub.com", password: "123456", role: "admin", specialization: "" }
];

// طلبة ديمو عشان جداول الأدمن تبقى مليانة وبياناتها من الداتابيز
const DEMO_STUDENTS = [
    ["Mohamed Ali", "mohamed@email.com", "Frontend", "Advanced", "Active"],
    ["Sarah Ahmed", "sarah@email.com", "UI/UX Design", "Intermediate", "Active"],
    ["Youssef Kamal", "youssef@email.com", "Backend", "Advanced", "Active"],
    ["Nour Hassan", "nour@email.com", "Frontend", "Beginner", "Active"],
    ["Omar Tarek", "omar@email.com", "Backend", "Intermediate", "Suspended"],
    ["Mariam Adel", "mariam@email.com", "UI/UX Design", "Advanced", "Active"],
    ["Khaled Ibrahim", "khaled@email.com", "Frontend", "Intermediate", "Active"],
    ["Habiba Samir", "habiba@email.com", "UI/UX Design", "Beginner", "Active"],
    ["Ali Mostafa", "ali@email.com", "Backend", "Advanced", "Active"],
    ["Salma Fouad", "salma@email.com", "Frontend", "Intermediate", "Active"],
    ["Ahmed Nabil", "ahmed@email.com", "Backend", "Beginner", "Suspended"],
    ["Dina Sherif", "dina@email.com", "UI/UX Design", "Intermediate", "Active"]
];

const SEED_APPS = [
    { role: "UI/UX Intern", company: "TechNova", short: "TN", city: "Remote", date: "2026-12-20", status: "Under Review" },
    { role: "QA Engineer Intern", company: "Amazon", short: "AM", city: "Cairo", date: "2026-12-16", status: "Rejected" },
    { role: "Software Engineer Intern", company: "Future Web", short: "FW", city: "Hybrid", date: "2026-12-12", status: "Shortlisted" },
    { role: "Mobile Developer Intern", company: "Google", short: "GO", city: "Remote", date: "2026-12-09", status: "Under Review" },
    { role: "Data Analysis Intern", company: "Valeo", short: "VA", city: "Giza", date: "2026-12-04", status: "Shortlisted" }
];

const SEED_NOTIFS = [
    { role: "admin", icon: "👨‍🎓", color: "blue", body: "<b>Mohamed Ali</b> created a student account", ago: "5 minutes ago" },
    { role: "admin", icon: "💼", color: "orange", body: "<b>TechNova</b> posted a new internship waiting for approval", ago: "25 minutes ago" },
    { role: "admin", icon: "⚠️", color: "red", body: "New report from <b>Unknown company</b>", ago: "1 hour ago" },
    { role: "admin", icon: "✅", color: "green", body: "<b>DesignHub</b> submitted a task for review", ago: "Yesterday" },
    { role: "student", icon: "📄", color: "blue", body: "Your application to <b>Google</b> is under review", ago: "10 minutes ago" },
    { role: "student", icon: "👀", color: "orange", body: "<b>TechNova</b> viewed your portfolio", ago: "2 hours ago" },
    { role: "student", icon: "⭐", color: "green", body: "New match: <b>Data Science Intern</b> at Microsoft (79%)", ago: "Yesterday" },
    { role: "student", icon: "✅", color: "green", body: "Your task <b>Responsive Navbar</b> was rated 4.8", ago: "2 days ago" },
    { role: "company", icon: "👩‍🎓", color: "blue", body: "<b>Sara Ali</b> applied to Frontend Intern", ago: "5 minutes ago" },
    { role: "company", icon: "📝", color: "orange", body: "<b>Ahmed Mohamed</b> submitted a task for review", ago: "1 hour ago" },
    { role: "company", icon: "✅", color: "green", body: "Your internship <b>Backend Intern</b> was approved", ago: "Yesterday" },
    { role: "company", icon: "⚠️", color: "red", body: "A student reported a problem with an internship", ago: "2 days ago" }
];

function jobKey(title, company) { return title + "|" + company; }

function seed(force) {
    const usersCount = db.prepare("SELECT COUNT(*) AS n FROM users").get().n;
    if (usersCount > 0 && !force) { return false; }

    const now = new Date().toISOString();
    const insertUser = db.prepare(
        "INSERT OR IGNORE INTO users (name, email, password_hash, role, specialization, status, created_at) VALUES (?,?,?,?,?,?,?)"
    );
    const insertCompany = db.prepare("INSERT OR IGNORE INTO companies (name, sector, city, logo) VALUES (?,?,?,?)");
    const insertJob = db.prepare(
        "INSERT OR IGNORE INTO jobs (title, company, short, field, skills, city, type, months, match) VALUES (?,?,?,?,?,?,?,?,?)"
    );
    const insertApp = db.prepare(
        "INSERT OR IGNORE INTO applications (email, job_key, role, company, short, city, date, status) VALUES (?,?,?,?,?,?,?,?)"
    );
    const insertNotif = db.prepare("INSERT INTO notifications (role, icon, color, body, ago) VALUES (?,?,?,?,?)");

    db.exec("BEGIN");
    try {
        DEMO_USERS.forEach(u => {
            insertUser.run(u.name, u.email, bcrypt.hashSync(u.password, 10), u.role, u.specialization || "", "Active", now);
        });

        const hash = bcrypt.hashSync("123456", 10);
        const insertProfile = db.prepare("INSERT OR REPLACE INTO profiles (email, data) VALUES (?,?)");
        DEMO_STUDENTS.forEach(st => {
            insertUser.run(st[0], st[1], hash, "student", st[2], st[4], now);
            insertProfile.run(st[1], JSON.stringify({ level: st[3] }));
        });

        const data = readDataJs();
        (data.companies || []).forEach(c => insertCompany.run(c[0], c[1], c[2], c[3] || ""));
        (data.jobs || []).forEach(j => insertJob.run(j[0], j[1], j[2], j[3], j[4], j[5], j[6], j[7], j[8]));

        SEED_APPS.forEach(a => {
            insertApp.run("student@internhub.com", jobKey(a.role, a.company), a.role, a.company, a.short, a.city, a.date, a.status);
        });

        if (db.prepare("SELECT COUNT(*) AS n FROM notifications").get().n === 0) {
            SEED_NOTIFS.forEach(n => insertNotif.run(n.role, n.icon, n.color, n.body, n.ago));
        }
        db.exec("COMMIT");
    } catch (err) {
        db.exec("ROLLBACK");
        throw err;
    }
    return true;
}

if (require.main === module) {
    const force = process.argv.indexOf("--reset") !== -1;
    if (force) {
        db.exec("DELETE FROM users; DELETE FROM companies; DELETE FROM jobs; DELETE FROM applications; DELETE FROM notifications;");
    }
    const did = seed(force);
    console.log(did ? "Seeded the database from data.js" : "Database already has data (use --reset to rebuild)");
    console.log("users:", db.prepare("SELECT COUNT(*) AS n FROM users").get().n,
                "jobs:", db.prepare("SELECT COUNT(*) AS n FROM jobs").get().n,
                "companies:", db.prepare("SELECT COUNT(*) AS n FROM companies").get().n);
} else {
    seed(false);
}

module.exports = { db, jobKey };
