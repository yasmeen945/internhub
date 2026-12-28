const me = IHStudent.initShell();

const gapList = document.getElementById("gapList");
const levelText = document.getElementById("levelText");

const MY_SKILLS = (me && Array.isArray(me.skills) && me.skills.length)
    ? me.skills
    : ["HTML", "CSS", "JavaScript", "Git"];

levelText.textContent = (me && me.level) ? me.level : "Not tested yet";

const mySkillsBox = document.getElementById("mySkills");
if (mySkillsBox) { mySkillsBox.textContent = MY_SKILLS.join(", "); }

// نحسب أكتر المهارات المطلوبة في الانترنشيبس
const demand = {};

jobs.forEach(function (job) {
    const skills = String(job[4] || "").split(",");
    skills.forEach(function (raw) {
        const skill = raw.trim();
        if (!skill) { return; }
        demand[skill] = (demand[skill] || 0) + 1;
    });
});

const ranked = Object.keys(demand)
    .map(function (skill) { return { skill: skill, count: demand[skill] }; })
    .sort(function (a, b) { return b.count - a.count; })
    .slice(0, 8);

const maxCount = ranked.length ? ranked[0].count : 1;

gapList.innerHTML = ranked.map(function (item) {
    const has = MY_SKILLS.some(function (s) {
        return String(s).trim().toLowerCase() === item.skill.toLowerCase();
    });
    const width = Math.round(item.count / maxCount * 100);
    return '<div class="gap-row">' +
        '<div class="gap-head">' +
            '<h3>' + item.skill + '</h3>' +
            '<span>' + item.count + ' internships • ' + (has ? 'you have it' : 'learn next') + '</span>' +
        '</div>' +
        '<div class="gap-bar"><i class="' + (has ? '' : 'missing') + '" style="width:' + width + '%"></i></div>' +
    '</div>';
}).join("");
