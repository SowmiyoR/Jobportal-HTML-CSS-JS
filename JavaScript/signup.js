// SIGNUP FUNCTION
// Step-by-Step Signup Validation & JSON Server Storage
async function signupFunction(event) {
    event.preventDefault();

	// 1. Get Values
    const name = document.getElementById("signupName")?.value.trim();
    const email = document.getElementById("signupEmail")?.value.trim();
    const role = document.getElementById("signupRole")?.value;
    const phone = document.getElementById("signupPhone")?.value.trim();
    const password = document.getElementById("signupPassword")?.value.trim();
    const confirmPass = document.getElementById("confirmPassword")?.value.trim();
    const termsAccepted = document.getElementById("modalTerms")?.checked;

    // VALIDATIONS
    
	// STEP 1: Full Name
    if (!name || !/^[A-Za-z\s]{3,}$/.test(name)) {
        return showCustomError("Name must be at least 3 letters");
    }

	// STEP 2: Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailPattern.test(email)) {
        return showCustomError("Please enter a valid email format");
    }

	// STEP 3: Role
    if (!role) {
        return showCustomError("Please select a Role (Job Seeker or Employer)");
    }

	 // STEP 4: Phone
    const phonePattern = /^[6-9]\d{9}$/;
    if (!phone || !phonePattern.test(phone)) {
        return showCustomError("Enter valid 10-digit number");
    }

	// STEP 5: Password Strength
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
    if (!password || !passwordPattern.test(password)) {
        return showCustomError("Password must be 8+ chars (Include: Upper, Lower, Number, Special)");
    }
	
	// STEP 6: Confirm Password
    if (password !== confirmPass) {
        return showCustomError("Passwords do not match!");
    }

	// STEP 7: Terms & Conditions
    if (!termsAccepted) {
        return showCustomError("You must agree to the Terms & Conditions");
    }

	 // --- JSON SERVER STORAGE ---
    // DATA
    const newUser = {
        id: Date.now(),
        name,
        email,
        role,
        phone, 
        password, // Reminder: In a production app, never store plain text passwords
	 id: Date.now().toString() // Unique ID for JSON Server
    };

    try {
        const response = await fetch("http://localhost:3000/users", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newUser)
        });

        if (response.ok) {

            // SUCCESS TOAST
            const successToastEl = document.getElementById("successToast");
            successToastEl.querySelector(".toast-body").innerText = "Registration Successful!";
            const successToast = new bootstrap.Toast(successToastEl);
            successToast.show();

            // RESET + CLOSE MODAL
            document.getElementById("modalSignupForm").reset();

            setTimeout(() => {
                const modalEl = document.getElementById("signupModal");
                const modal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
                modal.hide();
            }, 1500);

        } else {
            showCustomError("Failed to save data");
        }

    } catch (error) {
        console.error(error);
        showCustomError("JSON Server not running");
    }
}


// ERROR TOAST FUNCTION
function showCustomError(message) {
    const errorToastEl = document.getElementById("errorToast");

    if (!errorToastEl) {
        alert(message);
        return;
    }

    const msg = document.getElementById("errorMessage");
    if (msg) msg.innerText = message;

    const toast = new bootstrap.Toast(errorToastEl);
    toast.show();
}


// RESET FORM WHEN MODAL CLOSE
document.addEventListener("hidden.bs.modal", function (event) {
    if (event.target.id === "signupModal") {
        const form = document.getElementById("modalSignupForm");
        if (form) form.reset();
    }
});

