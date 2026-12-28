/* ===== Contact form ===== */

const formBox = document.getElementById("formBox");
const successBox = document.getElementById("successBox");
const form = document.getElementById("contactForm");

const nameInput = document.getElementById("cName");
const emailInput = document.getElementById("cEmail");
const typeInput = document.getElementById("cType");
const subjectInput = document.getElementById("cSubject");
const messageInput = document.getElementById("cMessage");

const errName = document.getElementById("errName");
const errEmail = document.getElementById("errEmail");
const errMessage = document.getElementById("errMessage");
const successText = document.getElementById("successText");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setError(input, span, text) {
    if (text) {
        input.classList.add("invalid");
        span.textContent = text;
    } else {
        input.classList.remove("invalid");
        span.textContent = "";
    }
}

function validate() {
    let ok = true;

    if (nameInput.value.trim().length < 2) {
        setError(nameInput, errName, "Please enter your name.");
        ok = false;
    } else {
        setError(nameInput, errName, "");
    }

    if (!EMAIL_RE.test(emailInput.value.trim())) {
        setError(emailInput, errEmail, "Please enter a valid email address.");
        ok = false;
    } else {
        setError(emailInput, errEmail, "");
    }

    if (messageInput.value.trim().length < 10) {
        setError(messageInput, errMessage, "Please write at least 10 characters.");
        ok = false;
    } else {
        setError(messageInput, errMessage, "");
    }

    return ok;
}

/* live clearing while typing */
[nameInput, emailInput, messageInput].forEach(function (input) {
    input.addEventListener("input", function () {
        input.classList.remove("invalid");
    });
});

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!validate()) {
        return;
    }

    const msg = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        type: typeInput.value,
        subject: subjectInput.value.trim() || "(no subject)",
        message: messageInput.value.trim(),
        date: new Date().toISOString()
    };

    /* Demo project: no server, so messages are stored in the browser */
    try {
        const list = JSON.parse(localStorage.getItem("ih_contact_messages") || "[]");
        list.push(msg);
        localStorage.setItem("ih_contact_messages", JSON.stringify(list));
    } catch (err) {
        /* storage may be blocked on file:// in some browsers - the form still works */
    }

    successText.textContent = "Thanks " + msg.name.split(" ")[0] +
        ", we received your message and we'll reply to " + msg.email + " within 24 hours.";

    formBox.hidden = true;
    successBox.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("sendAnother").addEventListener("click", function () {
    form.reset();
    [nameInput, emailInput, messageInput].forEach(function (i) { i.classList.remove("invalid"); });
    errName.textContent = "";
    errEmail.textContent = "";
    errMessage.textContent = "";
    successBox.hidden = true;
    formBox.hidden = false;
});
