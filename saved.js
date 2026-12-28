// ===== الانترنشيبس المحفوظة (localStorage) =====
const SAVED_KEY = "internhub_saved";

function savedList() {
    try {
        return JSON.parse(localStorage.getItem(SAVED_KEY)) || [];
    } catch (e) {
        return [];
    }
}

function jobKey(title, company) {
    return title + "|" + company;
}

function isSaved(key) {
    return savedList().indexOf(key) !== -1;
}

// بترجع true لو اتحفظ، وfalse لو اتشال
function toggleSaved(key) {
    const list = savedList();
    const i = list.indexOf(key);
    if (i === -1) { list.push(key); } else { list.splice(i, 1); }
    localStorage.setItem(SAVED_KEY, JSON.stringify(list));

    // نفس الحفظ على السيرفر
    if (window.IHApi && IHApi.token()) {
        if (i === -1) {
            IHApi.request("POST", "/api/saved", { key: key }).catch(function () {});
        } else {
            IHApi.request("DELETE", "/api/saved/" + encodeURIComponent(key)).catch(function () {});
        }
    }
    return i === -1;
}

function paintHeart(el, key) {
    const on = isSaved(key);
    el.textContent = on ? "♥" : "♡";
    el.style.color = on ? "red" : "";
}

// ===== لوجوهات الشركات =====
// تكبير اللوجو لكل شركة (1 = زي ما هو، أكبر من 1 = يكبّر)
const logoSizes = {
    "Microsoft": 1.45, "Google": 1.25, "Amazon": 1.45, "Oracle": 1.1,
    "Adobe": 1.5, "IBM": 1.45, "Meta": 1.4, "Vodafone": 1.1,
    "Valeo": 1, "PwC": 1.5, "Accenture": 1.35
};

function logoOf(name) {
    const found = companies.find(c => c[0] === name);
    return found ? found[3] : "";
}
