document.addEventListener("DOMContentLoaded", function () {
    const accountForm = document.getElementById("account-form");

    accountForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const fullName = document.getElementById("full-name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirm-password").value;

        // Basic form validation
        if (!fullName || !email || !password || !confirmPassword) {
            alert("Please fill in all fields.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        // Store user information in localStorage (for demo purposes)
        localStorage.setItem('userFullName', fullName);
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userPassword', password);

        alert("Account created successfully!");
        window.location.href = "login.html"; // Redirect to login page
    });
});
