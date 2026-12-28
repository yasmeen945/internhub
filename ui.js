/* ===== أدوات مشتركة لكل الصفحات =====
   توست بدل alert، تحقق من الفورم، التقديم على تدريب، وترجمة البيانات الجاية من data.js. */

window.IHUI = (function () {

    /* ---------- اللغة ---------- */
    function isAR() {
        try { return localStorage.getItem("lang") === "ar"; } catch (e) { return false; }
    }

    // نصوص واجهة صغيرة بنستخدمها في الكود
    function L(en, ar) { return isAR() ? ar : en; }

    /* ---------- ترجمة بيانات data.js ---------- */
    var AR_DATA = {
        city: {
            "Cairo": "القاهرة",
            "Giza": "الجيزة",
            "Alexandria": "الإسكندرية",
            "Remote": "عن بعد"
        },
        type: {
            "Remote": "عن بعد",
            "On-site": "من المقر",
            "Hybrid": "هجين"
        },
        sector: {
            "Software": "برمجيات",
            "Technology": "تقنية",
            "E-commerce": "تجارة إلكترونية",
            "Telecom": "اتصالات",
            "Automotive": "سيارات",
            "Consulting": "استشارات",
            "Banking": "بنوك",
            "Healthcare": "صحة",
            "Marketing": "تسويق",
            "Education": "تعليم"
        }
    };

    function t(group, value) {
        if (!isAR()) { return value; }
        var map = AR_DATA[group];
        return (map && map[value]) || value;
    }

    /* ---------- التوست ---------- */
    var timer = null;

    function toast(message, kind) {
        var box = document.getElementById("ihToast");
        if (!box) {
            box = document.createElement("div");
            box.id = "ihToast";
            document.body.appendChild(box);
        }
        box.className = "ih-toast show" + (kind ? " " + kind : "");
        box.textContent = message;
        clearTimeout(timer);
        timer = setTimeout(function () { box.classList.remove("show"); }, 2800);
    }

    /* ---------- التحقق من الفورم ---------- */
    function clearErrors(scope) {
        var root = scope || document;
        Array.prototype.forEach.call(root.querySelectorAll(".field-error"), function (el) { el.remove(); });
        Array.prototype.forEach.call(root.querySelectorAll(".invalid"), function (el) { el.classList.remove("invalid"); });
    }

    function errorFor(input, message) {
        if (!input) { return; }
        input.classList.add("invalid");
        var span = document.createElement("span");
        span.className = "field-error";
        span.textContent = message;
        input.insertAdjacentElement("afterend", span);
    }

    function validEmail(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || "").trim());
    }

    // rules: [{ el: input, msg: "نص", test: fn (اختياري) }]
    function check(rules) {
        clearErrors(document);
        var first = null;
        rules.forEach(function (rule) {
            var el = rule.el;
            if (!el) { return; }
            var ok = rule.test ? rule.test(el) : String(el.value || "").trim().length > 0;
            if (ok) { return; }
            errorFor(el, rule.msg);
            if (!first) { first = el; }
        });
        if (first) {
            first.focus();
            toast(L("Please fix the highlighted fields", "فيه حقول محتاجة تصحيح"), "error");
            return false;
        }
        return true;
    }

    /* ---------- التقديم على تدريب ---------- */
    var APP_KEY = "ih_applications";

    // نفس بيانات الطالب التجريبية، عشان التقديم من صفحة عامة ميمسحش الديمو
    var SEED_APPS = [
        { id: "a1", role: "UI/UX Intern", company: "TechNova", short: "TN", city: "Remote", date: "2026-12-20", status: "Under Review" },
        { id: "a2", role: "QA Engineer Intern", company: "Amazon", short: "AM", city: "Cairo", date: "2026-12-16", status: "Rejected" },
        { id: "a3", role: "Software Engineer Intern", company: "Future Web", short: "FW", city: "Hybrid", date: "2026-12-12", status: "Shortlisted" },
        { id: "a4", role: "Mobile Developer Intern", company: "Google", short: "GO", city: "Remote", date: "2026-12-09", status: "Under Review" },
        { id: "a5", role: "Data Analysis Intern", company: "Valeo", short: "VA", city: "Giza", date: "2026-12-04", status: "Shortlisted" }
    ];

    function apps() {
        try {
            var raw = localStorage.getItem(APP_KEY);
            if (raw === null) {
                localStorage.setItem(APP_KEY, JSON.stringify(SEED_APPS));
                return JSON.parse(JSON.stringify(SEED_APPS));
            }
            var list = JSON.parse(raw);
            return Array.isArray(list) ? list : JSON.parse(JSON.stringify(SEED_APPS));
        } catch (e) {
            return JSON.parse(JSON.stringify(SEED_APPS));
        }
    }

    function saveApps(list) {
        try { localStorage.setItem(APP_KEY, JSON.stringify(list)); } catch (e) { }
    }

    function today() {
        var d = new Date();
        return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    }

    function hasApplied(role, company) {
        return apps().some(function (a) {
            return a.status !== "Rejected" &&
                String(a.role).toLowerCase() === String(role).toLowerCase() &&
                String(a.company).toLowerCase() === String(company).toLowerCase();
        });
    }

    function me() {
        try { if (typeof IH !== "undefined" && IH && IH.current) { return IH.current(); } } catch (e) {}
        return null;
    }

    // بيرجع "ok" أو "login" أو "role" أو "duplicate"
    function apply(job) {
        var user = me();
        if (!user) {
            toast(L("Log in first to apply", "سجّلي دخول الأول عشان تقدّمي"), "error");
            setTimeout(function () { window.location.href = "login.html"; }, 1000);
            return Promise.resolve("login");
        }
        if (user.role !== "student") {
            toast(L("Only student accounts can apply", "التقديم متاح لحساب الطالب بس"), "error");
            return Promise.resolve("role");
        }
        if (hasApplied(job.role, job.company)) {
            toast(L("You already applied to this one", "انتِ مقدمة على التدريب ده بالفعل"), "error");
            return Promise.resolve("duplicate");
        }
        return IHApi.request("POST", "/api/applications", {
            role: job.role,
            company: job.company,
            short: job.short || String(job.company).slice(0, 2).toUpperCase(),
            city: job.city || "Remote"
        }).then(function (data) {
            var list = apps();
            list.unshift(data.application);
            saveApps(list);
            toast(L("Application sent ✓", "تم إرسال التقديم ✓"), "ok");
            return "ok";
        }).catch(function (err) {
            if (err.status === 409) {
                toast(L("You already applied to this one", "انتِ مقدمة على التدريب ده بالفعل"), "error");
                return "duplicate";
            }
            if (err.status === 401) {
                toast(L("Log in first to apply", "سجّلي دخول الأول عشان تقدّمي"), "error");
                setTimeout(function () { window.location.href = "login.html"; }, 1000);
                return "login";
            }
            toast(L("Something went wrong, try again", "حصل خطأ، جرّبي تاني"), "error");
            return "error";
        });
    }

    return {
        isAR: isAR, L: L, t: t,
        toast: toast,
        check: check, clearErrors: clearErrors, errorFor: errorFor, validEmail: validEmail,
        apply: apply, hasApplied: hasApplied, apps: apps
    };
})();
