// ============================================================
// المصادقة — بقت شغالة على الباك اند (server.js)
// البيانات الحقيقية في SQLite، والكاش هنا بس عشان الصفحات تقرا بسرعة.
// ============================================================
const IH = (function () {
    const PAGES = { student: "student dashboard.html", company: "company dashboard.html", admin: "admin dashboard.html" };

    function read(key, fallback) {
        try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch (e) { return fallback; }
    }
    function write(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
    }

    function current() {
        const me = read("ih_me", null);
        if (me && me.email) { return me; }
        const email = read("ih_session", null);
        if (!email) { return null; }
        const users = read("ih_users", []);
        const found = (users || []).find(function (u) {
            return String(u.email).toLowerCase() === String(email).toLowerCase();
        });
        return found || null;
    }

    function startSession(user) {
        write("ih_session", user.email);
        write("ih_me", user);
    }

    // بترجع Promise<{ok, user}> أو {ok:false, error}
    function login(email, password) {
        return IHApi.request("POST", "/api/auth/login", { email: email, password: password })
            .then(function (data) {
                IHApi.setToken(data.token);
                startSession(data.user);
                return IHApi.boot().then(function () { return { ok: true, user: data.user }; });
            })
            .catch(function (err) {
                return {
                    ok: false,
                    error: err.status === 401
                        ? "Wrong email or password."
                        : "Can't reach the server. Make sure it's running (npm start)."
                };
            });
    }

    // بترجع Promise<{ok}> أو {ok:false, error}
    function register(user) {
        return IHApi.request("POST", "/api/auth/register", {
            name: user.name, email: user.email, password: user.password,
            role: user.role || "student", specialization: user.specialization || ""
        })
            .then(function () { return { ok: true }; })
            .catch(function (err) {
                if (err.status === 409) { return { ok: false, error: "This email is already registered. Please log in." }; }
                if (err.status === 400) { return { ok: false, error: "Please check the data you entered." }; }
                return { ok: false, error: "Couldn't create the account. Is the server running?" };
            });
    }

    function logout() {
        IHApi.setToken("");
        IHApi.clearUserData();
    }

    function update(patch) {
        const me = current();
        if (!me) { return; }
        write("ih_me", Object.assign({}, me, patch));
        IHApi.request("PUT", "/api/me", patch).catch(function () {});
    }

    function homeFor(role) { return PAGES[role] || "login.html"; }

    function requireRole(role) {
        const user = current();
        if (!user || user.role !== role) { window.location.href = "login.html"; return null; }
        return user;
    }

    function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

    // بترجع Promise<boolean>
    function exists(email) {
        return IHApi.request("GET", "/api/users/check?email=" + encodeURIComponent(email))
            .then(function (r) { return Boolean(r.exists); })
            .catch(function () { return false; });
    }

    // بترجع Promise<{ok, error}>
    function resetPassword(email, newPassword) {
        return IHApi.request("POST", "/api/auth/reset", { email: email, password: newPassword })
            .then(function () { return { ok: true }; })
            .catch(function () { return { ok: false, error: "There is no account with this email." }; });
    }

    return {
        register: register, startSession: startSession, current: current, update: update,
        login: login, logout: logout, homeFor: homeFor, requireRole: requireRole,
        validEmail: validEmail, exists: exists, resetPassword: resetPassword
    };
})();
try { window.IH = IH; } catch (e) {}
