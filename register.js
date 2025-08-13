document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent page refresh
  
    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const password = document.getElementById("password").value;
    const repeatPassword = document.getElementById("repeatPassword").value;
  
    // Check if passwords match
    if (password !== repeatPassword) {
      alert("Passwords do not match!");
      return;
    }
  
    // Create user object
    const user = {
      name,
      email,
      mobile,
      password,
    };
  
    // Get existing users from localStorage or create empty array
    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
  
    // Add new user to the list
    existingUsers.push(user);
  
    // Save updated list back to localStorage
    localStorage.setItem("users", JSON.stringify(existingUsers));
  
    alert("Registration successful! User data saved to localStorage.");
  
    // Optionally clear the form
    document.getElementById("registerForm").reset();
  
    // Or redirect to login page
    // window.location.href = "login.html";
  });
  