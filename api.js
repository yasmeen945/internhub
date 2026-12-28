/* ============================================================
   api.js — طبقة الاتصال بالباك اند
   الواجهة بتقرا من localStorage كاش، والكاش بيتحدث من السيرفر،
   وأي تعديل بيتكتب على السيرفر كمان (write-through).
   ============================================================ */

window.IHApi = (function () {

    var TOKEN_KEY = "ih_token";
    var CACHE_KEY = "ih_cache";
    var ME_KEY = "ih_me";

    var nativeSet = Storage.prototype.setItem;
    var nativeRemove = Storage.prototype.removeItem;
    var applying = false;          // عشان مانبعتش للسيرفر وإحنا بنحط البيانات الجاية منه
    var timers = {};

    var PERSIST = /^(ih_|internhub_)/;
    var LOCAL_ONLY = ["ih_token", "ih_cache", "ih_me", "ih_session", "darkMode", "lang"];
    // دول ليهم جداول في السيرفر، فمش بنبعتهم كـ store عشان مايتعارضوش مع بيانات الـ bootstrap
    var NO_SYNC = ["ih_applications", "internhub_saved", "ih_users"];

    function raw(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
    function put(key, value) { nativeSet.call(localStorage, key, value); }
    function drop(key) { nativeRemove.call(localStorage, key); }

    function token() { return raw(TOKEN_KEY) || ""; }
    function setToken(t) { t ? put(TOKEN_KEY, t) : drop(TOKEN_KEY); }

    /* ---------- نداء الـ API ---------- */
    function request(method, path, body) {
        var opts = { method: method, headers: {} };
        if (token()) { opts.headers.Authorization = "Bearer " + token(); }
        if (body !== undefined) {
            opts.headers["Content-Type"] = "application/json";
            opts.body = JSON.stringify(body);
        }
        return fetch(path, opts).then(function (res) {
            return res.text().then(function (txt) {
                var data = {};
                try { data = txt ? JSON.parse(txt) : {}; } catch (e) { data = { raw: txt }; }
                if (!res.ok) {
                    var err = new Error(data.error || ("http_" + res.status));
                    err.status = res.status;
                    err.data = data;
                    throw err;
                }
                return data;
            });
        });
    }

    /* ---------- تحويل بيانات السيرفر للكاش اللي الصفحات بتقراه ---------- */
    function hydrate(b) {
        applying = true;
        try {
            if (b.user) {
                put(ME_KEY, JSON.stringify(b.user));
                put("ih_session", JSON.stringify(b.user.email));
            }
            if (b.users) { put("ih_users", JSON.stringify(b.users)); }
            if (b.applications) { put("ih_applications", JSON.stringify(b.applications)); }
            if (b.saved) { put("internhub_saved", JSON.stringify(b.saved)); }
            if (b.store) {
                Object.keys(b.store).forEach(function (k) { put(k, b.store[k]); });
            }
            put(CACHE_KEY, JSON.stringify(b));
        } finally {
            applying = false;
        }
    }

    /* ---------- التشغيل: كاش فوري وبعدها تحديث من السيرفر ---------- */
    function boot() {
        var cached = raw(CACHE_KEY);
        if (cached) { try { hydrate(JSON.parse(cached)); } catch (e) {} }
        if (!token()) { return Promise.resolve(null); }
        return request("GET", "/api/bootstrap")
            .then(function (b) { hydrate(b); return b; })
            .catch(function () { return null; });
    }

    function clearUserData() {
        try {
            var keys = [];
            for (var i = 0; i < localStorage.length; i++) {
                var k = localStorage.key(i);
                if (k && PERSIST.test(k) && LOCAL_ONLY.indexOf(k) === -1) { keys.push(k); }
            }
            keys.forEach(drop);
            drop(CACHE_KEY); drop(ME_KEY); drop("ih_session");
        } catch (e) {}
    }

    /* ---------- write-through: أي كتابة في الكاش بتروح للسيرفر ---------- */
    Storage.prototype.setItem = function (key, value) {
        nativeSet.call(this, key, value);
        try {
            if (this !== localStorage || applying) { return; }
            if (!PERSIST.test(key) || LOCAL_ONLY.indexOf(key) !== -1 || NO_SYNC.indexOf(key) !== -1) { return; }
            if (!token()) { return; }
            clearTimeout(timers[key]);
            timers[key] = setTimeout(function () {
                request("POST", "/api/store", { key: key, value: String(value) }).catch(function () {});
            }, 350);
        } catch (e) {}
    };

    return {
        boot: boot,
        request: request,
        token: token,
        setToken: setToken,
        hydrate: hydrate,
        clearUserData: clearUserData,
        get: raw,
        set: put,
        remove: drop
    };
})();
