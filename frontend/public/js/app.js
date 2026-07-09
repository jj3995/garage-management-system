// frontend/public/js/app.js

const API_URL = "/api";

async function apiCall(endpoint, options = {}) {
  const token = localStorage.getItem("token");
  console.log("🔑 Token:", token ? "Present" : "Missing");

  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Request failed");
    }

    return data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

function formatDate(dateString) {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function showError(message) {
  const errorDiv = document.getElementById("errorMessage");
  if (errorDiv) {
    errorDiv.textContent = message;
    errorDiv.style.display = "block";
    setTimeout(() => {
      errorDiv.style.display = "none";
    }, 5000);
  } else {
    alert(message);
  }
}

function showSuccess(message) {
  const successDiv = document.getElementById("successMessage");
  if (successDiv) {
    successDiv.textContent = message;
    successDiv.style.display = "block";
    setTimeout(() => {
      successDiv.style.display = "none";
    }, 5000);
  }
}

function isAuthenticated() {
  return !!localStorage.getItem("token");
}

function requireAuth() {
  if (!isAuthenticated()) {
    window.location.href = "/login";
    return false;
  }
  return true;
}

function getUser() {
  const userStr = localStorage.getItem("user");
  try {
    return userStr ? JSON.parse(userStr) : null;
  } catch {
    return null;
  }
}

function updateUserDisplay() {
  const user = getUser();
  const userNameEl = document.getElementById("userName");
  const userFullNameEl = document.getElementById("userFullName");

  if (userNameEl && user) {
    userNameEl.textContent = user.username || "User";
  }

  if (userFullNameEl && user) {
    userFullNameEl.textContent = user.full_name || "User";
  }
}

async function logout() {
  try {
    await apiCall("/auth/logout", { method: "POST" });
  } catch (error) {
    console.error("Logout error:", error);
  } finally {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  }
}

// Export for use in other scripts
window.apiCall = apiCall;
window.formatCurrency = formatCurrency;
window.formatDate = formatDate;
window.showError = showError;
window.showSuccess = showSuccess;
window.isAuthenticated = isAuthenticated;
window.requireAuth = requireAuth;
window.getUser = getUser;
window.updateUserDisplay = updateUserDisplay;
window.logout = logout;
