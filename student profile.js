const me = IHStudent.initShell();

const errorBox = document.getElementById("profileError");

function fill() {
    document.getElementById("fullName").value = me.name || "";
    document.getElementById("email").value = me.email || "";
    document.getElementById("specialization").value = me.specialization || "Frontend";
    document.getElementById("university").value = me.university || "";
    document.getElementById("city").value = me.city || "";
    document.getElementById("phone").value = me.phone || "";
    document.getElementById("skills").value = Array.isArray(me.skills) ? me.skills.join(", ") : (me.skills || "");
    document.getElementById("bio").value = me.bio || "";
}

fill();

document.getElementById("saveProfile").addEventListener("click", function () {
    const name = document.getElementById("fullName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const skillsText = document.getElementById("skills").value.trim();

    errorBox.textContent = "";

    if (name.length < 3) {
        errorBox.textContent = "Please write your full name.";
        return;
    }

    if (phone && !/^[0-9+\s-]{8,}$/.test(phone)) {
        errorBox.textContent = "Please write a correct phone number.";
        return;
    }

    const skills = skillsText
        ? skillsText.split(",").map(function (s) { return s.trim(); }).filter(Boolean)
        : [];

    IH.update({
        name: name,
        specialization: document.getElementById("specialization").value,
        university: document.getElementById("university").value.trim(),
        city: document.getElementById("city").value.trim(),
        phone: phone,
        skills: skills,
        bio: document.getElementById("bio").value.trim()
    });

    const fresh = IH.current();
    const nameTag = document.querySelector(".topbar .student-info h4");
    if (nameTag) { nameTag.textContent = fresh.name; }
    const avatar = document.querySelector(".student-avatar");
    if (avatar) { avatar.textContent = String(fresh.name).trim().charAt(0).toUpperCase(); }

    IHStudent.toast("Profile saved");
});
