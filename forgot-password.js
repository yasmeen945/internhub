// Forgot password (front-end demo).
// No email is sent: the account is checked in the browser and the new password
// is saved in localStorage. A real reset link needs a server that sends email.
let resetEmail = "";

function showStep(id) {
    document.querySelectorAll(".step").forEach(function (step) {
        step.classList.remove("active");
    });
    document.getElementById(id).classList.add("active");
}

const emailForm = document.getElementById("emailForm");
if (emailForm) {
    emailForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const email = document.getElementById("resetEmail").value.trim();
        const error = document.getElementById("emailError");

        if (!IH.validEmail(email)) {
            error.textContent = "Write a valid email address.";
            return;
        }
        error.textContent = "";
        IH.exists(email).then(function (found) {
            if (!found) {
                error.textContent = "There is no account with this email.";
                return;
            }
            resetEmail = email;
            document.getElementById("resetFor").textContent = "Account: " + email;
            showStep("stepPassword");
        });
    });
}

const passwordForm = document.getElementById("passwordForm");
if (passwordForm) {
    passwordForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const password = document.getElementById("newPassword").value;
        const confirm = document.getElementById("confirmPassword").value;
        const error = document.getElementById("passwordError");

        if (password.length < 6) {
            error.textContent = "The password must be at least 6 characters.";
            return;
        }
        if (password !== confirm) {
            error.textContent = "The two passwords are not the same.";
            return;
        }

        error.textContent = "";
        IH.resetPassword(resetEmail, password).then(function (result) {
            if (!result.ok) {
                error.textContent = result.error;
                return;
            }
            document.getElementById("doneText").textContent =
                "The password for " + resetEmail + " has been changed.";
            showStep("stepDone");
        });
    });
}