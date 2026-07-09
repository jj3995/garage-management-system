// frontend/public/js/auth.js

document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", handleLogin);
  }

  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", handleRegister);
  }
});

async function handleLogin(e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorDiv = document.getElementById("errorMessage");

  errorDiv.style.display = "none";

  if (!username || !password) {
    showError("Please fill in all fields");
    return;
  }

  try {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (data.success) {
      localStorage.setItem("token", data.data.token);
      localStorage.setItem("user", JSON.stringify(data.data.user));
      window.location.href = "/dashboard";
    } else {
      showError(data.message || "Login failed");
    }
  } catch (error) {
    console.error("Login error:", error);
    showError("Server error. Please try again.");
  }
}

async function handleRegister(e) {
  e.preventDefault();

  const full_name = document.getElementById("full_name").value.trim();
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirm_password = document
    .getElementById("confirm_password")
    .value.trim();
  const errorDiv = document.getElementById("errorMessage");

  errorDiv.style.display = "none";

  if (!full_name || !username || !email || !password || !confirm_password) {
    showError("Please fill in all fields");
    return;
  }

  if (password !== confirm_password) {
    showError("Passwords do not match");
    return;
  }

  if (password.length < 6) {
    showError("Password must be at least 6 characters");
    return;
  }

  try {
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ full_name, username, email, password }),
    });

    const data = await response.json();

    if (data.success) {
      localStorage.setItem("token", data.data.token);
      localStorage.setItem("user", JSON.stringify(data.data.user));
      window.location.href = "/dashboard";
    } else {
      showError(data.message || "Registration failed");
    }
  } catch (error) {
    console.error("Registration error:", error);
    showError("Server error. Please try again.");
  }
}
