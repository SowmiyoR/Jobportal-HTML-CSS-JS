document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("contactForm");

    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        const nameInput = document.getElementById("fullName");
        const phoneInput = document.getElementById("phone");
        const emailInput = document.getElementById("email");
        const messageInput = document.getElementById("message");

        const name = nameInput.value.trim();
        const phone = phoneInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();

        let isValid = true;
        let errors = [];

        // RESET
        document.querySelectorAll(".form-control").forEach(input => {
            input.classList.remove("is-invalid", "is-valid");
        });

        // NAME
        if (!/^[A-Za-z\s]{3,}$/.test(name)) {
            nameInput.classList.add("is-invalid");
            isValid = false;
            errors.push("Enter valid name (min 3 letters)");
        } else {
            nameInput.classList.add("is-valid");
        }

        // PHONE
        if (!/^[6-9]\d{9}$/.test(phone)) {
            phoneInput.classList.add("is-invalid");
            isValid = false;
            errors.push("Enter valid 10-digit phone number");
        } else {
            phoneInput.classList.add("is-valid");
        }

        // EMAIL
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            emailInput.classList.add("is-invalid");
            isValid = false;
            errors.push("Enter valid email address");
        } else {
            emailInput.classList.add("is-valid");
        }

        // MESSAGE
        if (message === "") {
            messageInput.classList.add("is-invalid");
            isValid = false;
            errors.push("Message cannot be empty");
        } else {
            messageInput.classList.add("is-valid");
        }

        // STOP IF INVALID
        if (!isValid) {
            showError(errors);
            return;
        }

        const data = { name, phone, email, message };

        try {
            const response = await fetch("http://localhost:3000/contacts", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                showSuccess("Message sent successfully!");
                form.reset();

                document.querySelectorAll(".form-control").forEach(input => {
                    input.classList.remove("is-valid");
                });

            } else {
                showError(["Failed to save data"]);
            }

        } catch (error) {
            showError(["Server not running"]);
        }

    });

});


// SUCCESS TOAST
function showSuccess(msg) {
    const toastEl = document.getElementById("successToast");

    if (!toastEl) {
        alert(msg); // fallback
        return;
    }

    const body = toastEl.querySelector(".toast-body");
    body.innerText = msg;

    const toast = new bootstrap.Toast(toastEl);
    toast.show();
}

// ERROR TOAST (LINE BY LINE)
function showError(errors) {
    const toastEl = document.getElementById("errorToast");

    toastEl.querySelector(".toast-body").innerHTML = `
        <div><b>❌ Please fix:</b></div>
        <ul style="margin:5px 0 0 18px; padding:0;">
            ${errors.map(e => `<li>${e}</li>`).join("")}
        </ul>
    `;

    const toast = new bootstrap.Toast(toastEl, {
        delay: 5000,
        autohide: true
    });

    toast.show();
}
