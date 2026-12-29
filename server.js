/* ============================================================
   InternHub - السيرفر (Node + Express + SQLite)
   بيخدم ملفات الويبسايت نفسه + API تحت /api
   التشغيل:  npm install   وبعدها   npm start
   ============================================================ */

const path = require("path");
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { db, jobKey } = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;
const SECRET = process.env.JWT_SECRET || "internhub-dev-secret-change-me";

app.use(express.json({ limit: "2mb" }));

/* ---------- helpers ---------- */
function publicUser(row) {
    if (!row) { return null; }
    const profile = db.prepare("SELECT data FROM profiles WHERE email = ?").get(row.email);
    let extra = {};
    try { extra = JSON.parse(profile ? profile.data : "{}"); } catch (e) { extra = {}; }
    const apps = db.prepare("SELECT COUNT(*) AS n FROM applications WHERE email = ?").get(row.email).n;
    return Object.assign({ id: row.id, name: row.name, email: row.email, role: row.role,
        specialization: row.specialization || "", status: row.status, created_at: row.created_at,
        apps: apps }, extra);
}

function sign(user) {
    return jwt.sign({ email: user.email, role: user.role }, SECRET, { expiresIn: "30d" });
}

function auth(required) {
    return function (req, res, next) {
        const header = req.headers.authorization || "";
        const token = header.indexOf("Bearer ") === 0 ? header.slice(7) : "";
        if (!token) {
            if (required) { return res.status(401).json({ error: "unauthorized" }); }
            return next();
        }
        try {
            const payload = jwt.verify(token, SECRET);
            const row = db.prepare("SELECT * FROM users WHERE email = ?").get(payload.email);
            if (!row) {
                if (required) { return res.status(401).json({ error: "unauthorized" }); }
                return next();
            }
            req.user = row;
            next();
        } catch (e) {
            if (required) { return res.status(401).json({ error: "unauthorized" }); }
            next();
        }
    };
}

function today() { return new Date().toISOString().slice(0, 10); }

/* ---------- auth ---------- */
app.post("/api/auth/register", function (req, res) {
    const b = req.body || {};
    const name = String(b.name || "").trim();
    const email = String(b.email || "").trim().toLowerCase();
    const password = String(b.password || "");
    const role = ["student", "company", "admin"].indexOf(b.role) !== -1 ? b.role : "student";

    if (!name || !email || !password) { return res.status(400).json({ error: "missing_fields" }); }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { return res.status(400).json({ error: "invalid_email" }); }

    const exists = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
    if (exists) { return res.status(409).json({ error: "email_taken" }); }

    const info = db.prepare(
        "INSERT INTO users (name, email, password_hash, role, specialization, status, created_at) VALUES (?,?,?,?,?,?,?)"
    ).run(name, email, bcrypt.hashSync(password, 10), role, String(b.specialization || ""), "Active", new Date().toISOString());

    const row = db.prepare("SELECT * FROM users WHERE id = ?").get(info.lastInsertRowid);
    res.json({ token: sign(row), user: publicUser(row) });
});

app.post("/api/auth/login", function (req, res) {
    const b = req.body || {};
    const email = String(b.email || "").trim().toLowerCase();
    const password = String(b.password || "");
    const row = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
    if (!row || !bcrypt.compareSync(password, row.password_hash)) {
        return res.status(401).json({ error: "bad_credentials" });
    }
    res.json({ token: sign(row), user: publicUser(row) });
});

app.get("/api/me", auth(true), function (req, res) {
    res.json({ user: publicUser(req.user) });
});

app.put("/api/me", auth(true), function (req, res) {
    const patch = req.body || {};
    if (patch.name) { db.prepare("UPDATE users SET name = ? WHERE email = ?").run(String(patch.name), req.user.email); }
    if (patch.specialization !== undefined) {
        db.prepare("UPDATE users SET specialization = ? WHERE email = ?").run(String(patch.specialization), req.user.email);
    }
    const current = db.prepare("SELECT data FROM profiles WHERE email = ?").get(req.user.email);
    let data = {};
    try { data = JSON.parse(current ? current.data : "{}"); } catch (e) { data = {}; }
    Object.assign(data, patch);
    delete data.id; delete data.email; delete data.role; delete data.password; delete data.password_hash;
    db.prepare("INSERT INTO profiles (email, data) VALUES (?,?) ON CONFLICT(email) DO UPDATE SET data = excluded.data")
        .run(req.user.email, JSON.stringify(data));
    res.json({ user: publicUser(db.prepare("SELECT * FROM users WHERE email = ?").get(req.user.email)) });
});

app.post("/api/auth/reset", function (req, res) {
    const b = req.body || {};
    const email = String(b.email || "").trim().toLowerCase();
    const password = String(b.password || "");
    const row = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
    if (!row || password.length < 4) { return res.status(400).json({ error: "no_account" }); }
    db.prepare("UPDATE users SET password_hash = ? WHERE email = ?").run(bcrypt.hashSync(password, 10), email);
    res.json({ ok: true });
});

app.get("/api/users/check", function (req, res) {
    const email = String(req.query.email || "").trim().toLowerCase();
    const row = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
    res.json({ exists: Boolean(row) });
});

/* ---------- jobs & companies ---------- */
app.get("/api/jobs", function (req, res) {
    const rows = db.prepare("SELECT * FROM jobs WHERE status = 'Active' ORDER BY id").all();
    res.json({ jobs: rows.map(function (j) {
        return [j.title, j.company, j.short, j.field, j.skills, j.city, j.type, j.months, j.match];
    }) });
});

app.get("/api/companies", function (req, res) {
    const rows = db.prepare("SELECT * FROM companies ORDER BY id").all();
    res.json({ companies: rows.map(function (c) { return [c.name, c.sector, c.city, c.logo]; }) });
});

/* ---------- applications ---------- */
app.get("/api/applications/mine", auth(true), function (req, res) {
    const rows = db.prepare("SELECT * FROM applications WHERE email = ? ORDER BY date DESC").all(req.user.email);
    res.json({ applications: rows });
});

app.get("/api/applications", auth(true), function (req, res) {
    let rows;
    if (req.user.role === "admin") {
        rows = db.prepare("SELECT * FROM applications ORDER BY date DESC").all();
    } else if (req.user.role === "company") {
        const name = req.user.name;
        rows = db.prepare("SELECT * FROM applications WHERE company = ? ORDER BY date DESC").all(name);
    } else {
        rows = db.prepare("SELECT * FROM applications WHERE email = ? ORDER BY date DESC").all(req.user.email);
    }
    res.json({ applications: rows });
});

app.post("/api/applications", auth(true), function (req, res) {
    if (req.user.role !== "student") { return res.status(403).json({ error: "students_only" }); }
    const b = req.body || {};
    const role = String(b.role || "").trim();
    const company = String(b.company || "").trim();
    if (!role || !company) { return res.status(400).json({ error: "missing_fields" }); }

    const key = jobKey(role, company);
    const dup = db.prepare("SELECT id FROM applications WHERE email = ? AND job_key = ?").get(req.user.email, key);
    if (dup) { return res.status(409).json({ error: "duplicate" }); }

    const info = db.prepare(
        "INSERT INTO applications (email, job_key, role, company, short, city, date, status) VALUES (?,?,?,?,?,?,?,?)"
    ).run(req.user.email, key, role, company, String(b.short || ""), String(b.city || ""), today(), "Under Review");

    res.json({ application: db.prepare("SELECT * FROM applications WHERE id = ?").get(info.lastInsertRowid) });
});

app.patch("/api/applications/:id", auth(true), function (req, res) {
    const id = Number(req.params.id);
    const status = String((req.body || {}).status || "");
    if (!status) { return res.status(400).json({ error: "missing_status" }); }
    const row = db.prepare("SELECT * FROM applications WHERE id = ?").get(id);
    if (!row) { return res.status(404).json({ error: "not_found" }); }
    if (req.user.role === "student" && row.email !== req.user.email) { return res.status(403).json({ error: "forbidden" }); }
    if (req.user.role === "company" && row.company !== req.user.name) { return res.status(403).json({ error: "forbidden" }); }
    db.prepare("UPDATE applications SET status = ? WHERE id = ?").run(status, id);
    res.json({ application: db.prepare("SELECT * FROM applications WHERE id = ?").get(id) });
});

/* ---------- saved ---------- */
app.get("/api/saved", auth(true), function (req, res) {
    const rows = db.prepare("SELECT job_key FROM saved WHERE email = ?").all(req.user.email);
    res.json({ saved: rows.map(function (r) { return r.job_key; }) });
});

app.post("/api/saved", auth(true), function (req, res) {
    const key = String((req.body || {}).key || "");
    if (!key) { return res.status(400).json({ error: "missing_key" }); }
    db.prepare("INSERT OR IGNORE INTO saved (email, job_key) VALUES (?,?)").run(req.user.email, key);
    res.json({ ok: true, key: key });
});

app.delete("/api/saved/:key", auth(true), function (req, res) {
    db.prepare("DELETE FROM saved WHERE email = ? AND job_key = ?").run(req.user.email, req.params.key);
    res.json({ ok: true });
});

/* ---------- users (admin) ---------- */
app.get("/api/users", auth(true), function (req, res) {
    if (req.user.role !== "admin") { return res.status(403).json({ error: "forbidden" }); }
    const rows = db.prepare("SELECT * FROM users ORDER BY id").all();
    res.json({ users: rows.map(function (u) { return publicUser(u); }) });
});

app.patch("/api/users/:id", auth(true), function (req, res) {
    if (req.user.role !== "admin") { return res.status(403).json({ error: "forbidden" }); }
    const status = String((req.body || {}).status || "");
    if (!status) { return res.status(400).json({ error: "missing_status" }); }
    db.prepare("UPDATE users SET status = ? WHERE id = ?").run(status, Number(req.params.id));
    res.json({ ok: true });
});

/* ---------- notifications ---------- */
app.get("/api/notifications", auth(true), function (req, res) {
    const rows = db.prepare("SELECT * FROM notifications WHERE role = ? ORDER BY id").all(req.user.role);
    res.json({ notifications: rows });
});

/* ---------- store: تخزين باقي بيانات الواجهة (مهام، مشاريع، إعدادات، بروفايل الشركة...) ---------- */
app.post("/api/store", auth(true), function (req, res) {
    const b = req.body || {};
    const key = String(b.key || "");
    if (!key) { return res.status(400).json({ error: "missing_key" }); }
    const value = typeof b.value === "string" ? b.value : JSON.stringify(b.value);
    db.prepare("INSERT INTO store (email, key, value, updated_at) VALUES (?,?,?,?) " +
               "ON CONFLICT(email, key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
        .run(req.user.email, key, value, new Date().toISOString());
    res.json({ ok: true });
});

app.get("/api/store/:key", auth(true), function (req, res) {
    const row = db.prepare("SELECT value FROM store WHERE email = ? AND key = ?").get(req.user.email, req.params.key);
    res.json({ key: req.params.key, value: row ? row.value : null });
});

/* ---------- bootstrap: كل اللي الواجهة محتاجاه في نداء واحد ---------- */
app.get("/api/bootstrap", auth(true), function (req, res) {
    const user = publicUser(req.user);

    let applications = [];
    if (req.user.role === "admin") {
        applications = db.prepare("SELECT * FROM applications ORDER BY date DESC").all();
    } else if (req.user.role === "company") {
        applications = db.prepare("SELECT * FROM applications WHERE company = ? ORDER BY date DESC").all(req.user.name);
    } else {
        applications = db.prepare("SELECT * FROM applications WHERE email = ? ORDER BY date DESC").all(req.user.email);
    }

    const saved = db.prepare("SELECT job_key FROM saved WHERE email = ?").all(req.user.email)
        .map(function (r) { return r.job_key; });

    const store = {};
    const RESERVED = ["ih_applications", "internhub_saved", "ih_users", "ih_me"];
    db.prepare("SELECT key, value FROM store WHERE email = ?").all(req.user.email).forEach(function (r) {
        if (RESERVED.indexOf(r.key) === -1) { store[r.key] = r.value; }
    });

    let users = null;
    if (req.user.role === "admin") {
        users = db.prepare("SELECT * FROM users ORDER BY id").all().map(publicUser);
    }

    const jobs = db.prepare("SELECT * FROM jobs WHERE status = 'Active' ORDER BY id").all().map(function (j) {
        return [j.title, j.company, j.short, j.field, j.skills, j.city, j.type, j.months, j.match];
    });
    const companies = db.prepare("SELECT * FROM companies ORDER BY id").all()
        .map(function (c) { return [c.name, c.sector, c.city, c.logo]; });
    const notifications = db.prepare("SELECT * FROM notifications WHERE role = ? ORDER BY id").all(req.user.role);

    res.json({ user: user, jobs: jobs, companies: companies, applications: applications,
               saved: saved, store: store, users: users, notifications: notifications });
});

/* ---------- الملفات الثابتة (الواجهة) ---------- */
app.get("/", function (req, res) { res.sendFile(path.join(__dirname, "sector1.html")); });
app.use(express.static(__dirname, { extensions: ["html"], index: false }));

app.use(function (req, res) {
    if (req.path.indexOf("/api/") === 0) { return res.status(404).json({ error: "not_found" }); }
    res.status(404).sendFile(path.join(__dirname, "login.html"));
});

app.listen(PORT, function () {
    console.log("InternHub is running on http://localhost:" + PORT);
});
