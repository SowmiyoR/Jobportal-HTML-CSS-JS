// // Login Function to Admin Dashboard

function myfunction(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    const successToast = new bootstrap.Toast(document.getElementById('successToast'));
    const errorToast = new bootstrap.Toast(document.getElementById('errorToast'));

    // VALIDATION
    if (email === "" || password === "") {
        showCustomError("Please fill all fields");
        return;
    }

    // Email format check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showCustomError("Enter valid email address");
        return;
    }

    // LOGIN LOGIC
    if (email === "sowmi@jobportal.com" && password === "123") {
        successToast.show();
        setTimeout(() => {
            window.location.href = "/Pages/Admin/Admin.html";
        }, 1500);
    }

    // EMPLOYER
    else if (email === "roy@zoho.com" && password === "456") {
        successToast.show();
        setTimeout(() => {
            window.location.href = "/Pages/Employer/Employer.html";
        }, 1500);
    }

    // JOB SEEKER
    else if (email === "gokz@gmail.com" && password === "789") {
        successToast.show();
        setTimeout(() => {
            window.location.href = "/Pages/JobSeeker/JobSeeker.html";
        }, 1500);
    }

    // INVALID
    else {
        errorToast.show();
    }
}

// Helper function of login
function showCustomError(message) {
    document.getElementById("errorMessage").innerText = message;
    const errorToast = new bootstrap.Toast(document.getElementById('errorToast'));
    errorToast.show();
}

// Jobs Search 
function searchJobs() {
    const keyword = document.getElementById("searchKeyword").value.trim();
    const location = document.getElementById("searchLocation").value.trim();

    // Stop if both empty
    if (keyword === "" && location === "") {
        alert("Please enter job title or location");
        return; // stop function
    }

    // Store in URL params
    const params = new URLSearchParams();

    if (keyword) params.append("keyword", keyword);
    if (location) params.append("location", location);

    // Redirect only if input exists
    window.location.href = "/Jobs.html?" + params.toString();
}

// To Tob Bar
const backToTopBtn = document.getElementById("backToTop");

// Show button when scrolling
window.onscroll = function () {
    if (document.documentElement.scrollTop > 200) {
        backToTopBtn.style.display = "flex";
    } else {
        backToTopBtn.style.display = "none";
    }
};

// Scroll to top
backToTopBtn.onclick = function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};

//Modals -- Login -- Signup -- Forgot

document.addEventListener("DOMContentLoaded", () => {

  // Load Login
  fetch("components/login.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("login-component").innerHTML = data;
    });

  // Load Signup
  fetch("components/signup.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("signup-component").innerHTML = data;
    });

  // Load Forgot Password
  fetch("components/forgot.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("forgot-component").innerHTML = data;
    });

});


// Navigation bar
fetch("components/navigation.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("navbar-component").innerHTML = data;
  });



// Footer
fetch("components/footer.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("footer-component").innerHTML = data;
  });

// Animation of How it works
  const cards = document.querySelectorAll(".how-row .col-sm-3");

  function showOnScroll() {
    const triggerBottom = window.innerHeight - 100;

    cards.forEach((card, index) => {
      const cardTop = card.getBoundingClientRect().top;

      if (cardTop < triggerBottom) {
        setTimeout(() => {
          card.classList.add("show");
        }, index * 200); // delay for one-by-one effect
      }
    });
  }

  window.addEventListener("scroll", showOnScroll);

// Ratings animation number scroll

const counters = document.querySelectorAll(".counter");
let started = false;

function runCounter() {
  const section = document.querySelector(".banner-bottom");
  const sectionTop = section.getBoundingClientRect().top;
  const triggerPoint = window.innerHeight - 100;

  if (sectionTop < triggerPoint && !started) {
    counters.forEach(counter => {
      const target = +counter.getAttribute("data-target");
      let count = 0;
      const speed = target / 100;

      const updateCount = () => {
        count += speed;
        if (count < target) {
          counter.innerText = Math.floor(count);
          setTimeout(updateCount, 20);
        } else {
          // format with K+
          if (target >= 1000) {
            counter.innerText = (target / 1000) + "K+";
          } else {
            counter.innerText = target;
          }
        }
      };

      updateCount();
    });

    started = true;
  }
}

window.addEventListener("scroll", runCounter);

// Signup modal
document.addEventListener("DOMContentLoaded", () => {

    // Load Components FIRST
    Promise.all([
        fetch("components/signup.html").then(res => res.text())
    ]).then(([signupHTML]) => {

        document.getElementById("signup-component").innerHTML = signupHTML;

        //Attach event AFTER loading
        const form = document.getElementById("modalSignupForm");
        if (form) {
            form.addEventListener("submit", signupFunction);
        }

    });

});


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

// Forgot modal
document.addEventListener("DOMContentLoaded", () => {

    fetch("components/forgot.html")
        .then(res => res.text())
        .then(data => {

            document.getElementById("forgot-component").innerHTML = data;

            // NOW form exists → attach event here
            const form = document.getElementById("modalForgotForm");

            const toastEl = document.getElementById("simpleToast");
            const toastBody = toastEl.querySelector(".toast-body");
            const toast = new bootstrap.Toast(toastEl);

            form.addEventListener("submit", function (e) {
                e.preventDefault();

                toastBody.innerText = "Reset link sent successfully!";
                toast.show();

                const modalEl = document.getElementById("forgotModal");
                const modal = bootstrap.Modal.getInstance(modalEl);
                if (modal) modal.hide();

                form.reset();
            });

        });
});