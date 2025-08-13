
alert('Login successful!');

function validateForm() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Basic validation
    let isValid = true;

    if (email === "") {
        document.getElementById("email-error").textContent = "Email is required";
        isValid = false;
    } else {
        document.getElementById("email-error").textContent = "";
    }

    if (password === "") {
        document.getElementById("password-error").textContent = "Password is required";
        isValid = false;
    } else {
        document.getElementById("password-error").textContent = "";
    }

    if (!isValid) return false;

    // Save data to localStorage
    localStorage.setItem("loginEmail", email);
    localStorage.setItem("loginPassword", password);

    alert("Login details saved to localStorage!");

    // Redirect manually since you're using JS to prevent default form behavior
    window.location.href = "index.html";
    return false; // Prevent default form submission
}
