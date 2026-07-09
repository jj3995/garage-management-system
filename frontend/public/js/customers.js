// frontend/public/js/customers.js

console.log("✅ customers.js loaded!");

document.addEventListener("DOMContentLoaded", function () {
  console.log("✅ DOM loaded");
  if (!requireAuth()) return;
  updateUserDisplay();
  loadCustomers();

  const form = document.getElementById("customerForm");
  if (form) {
    form.addEventListener("submit", handleCustomerSubmit);
    console.log("✅ Form event listener attached");
  }
});

// Show Add Customer Modal
function showAddCustomer() {
  console.log("✅ Add Customer button clicked!");
  const modal = document.getElementById("customerModal");
  const form = document.getElementById("customerForm");
  const title = document.getElementById("modalTitle");

  if (!modal) {
    console.error("❌ Modal not found!");
    alert("Modal element not found!");
    return;
  }

  form.reset();
  document.getElementById("customerId").value = "";
  title.textContent = "Add New Customer";
  modal.style.display = "flex";
  console.log("✅ Modal should be visible");
}

// Close Modal
function closeCustomerModal() {
  const modal = document.getElementById("customerModal");
  if (modal) {
    modal.style.display = "none";
    console.log("✅ Modal closed");
  }
}

// Load customers from API
async function loadCustomers() {
  console.log("🔄 Loading customers...");
  try {
    const data = await apiCall("/customers");
    const customers = data.data || [];
    renderCustomers(customers);
  } catch (error) {
    console.error("❌ Error loading customers:", error);
    document.getElementById("customerList").innerHTML =
      '<p class="text-muted">Error loading customers</p>';
  }
}

// Render customers table
function renderCustomers(customers) {
  const container = document.getElementById("customerList");

  if (!customers || customers.length === 0) {
    container.innerHTML =
      '<p class="text-muted">No customers found. Click "Add Customer" to add one.</p>';
    return;
  }

  let html = `
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>City</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
    `;

  customers.forEach((customer) => {
    html += `
            <tr>
                <td>${customer.first_name} ${customer.last_name}</td>
                <td>${customer.email || "N/A"}</td>
                <td>${customer.phone || "N/A"}</td>
                <td>${customer.city || "N/A"}</td>
                <td>
                    <button class="btn btn-secondary btn-sm" onclick="editCustomer(${customer.id})">✏️ Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteCustomer(${customer.id})">🗑️ Delete</button>
                </td>
            </tr>
        `;
  });

  html += `
                </tbody>
            </table>
        </div>
    `;

  container.innerHTML = html;
}

// Handle form submission
async function handleCustomerSubmit(event) {
  event.preventDefault();
  console.log("✅ Form submitted");

  const id = document.getElementById("customerId").value;
  const data = {
    first_name: document.getElementById("first_name").value.trim(),
    last_name: document.getElementById("last_name").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    address: document.getElementById("address").value.trim(),
    city: document.getElementById("city").value.trim(),
    state: document.getElementById("state").value.trim(),
    zip_code: document.getElementById("zip_code").value.trim(),
  };

  if (!data.first_name || !data.last_name || !data.phone) {
    showError("Please fill in all required fields");
    return;
  }

  try {
    if (id) {
      await apiCall(`/customers/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      });
      showSuccess("Customer updated successfully");
    } else {
      await apiCall("/customers", {
        method: "POST",
        body: JSON.stringify(data),
      });
      showSuccess("Customer added successfully");
    }

    closeCustomerModal();
    loadCustomers();
  } catch (error) {
    console.error("❌ Error saving customer:", error);
    showError(error.message || "Error saving customer");
  }
}

// Edit customer
function editCustomer(id) {
  apiCall(`/customers/${id}`)
    .then((data) => {
      const customer = data.data;
      const modal = document.getElementById("customerModal");
      const title = document.getElementById("modalTitle");

      document.getElementById("customerId").value = customer.id;
      document.getElementById("first_name").value = customer.first_name;
      document.getElementById("last_name").value = customer.last_name;
      document.getElementById("email").value = customer.email || "";
      document.getElementById("phone").value = customer.phone || "";
      document.getElementById("address").value = customer.address || "";
      document.getElementById("city").value = customer.city || "";
      document.getElementById("state").value = customer.state || "";
      document.getElementById("zip_code").value = customer.zip_code || "";

      title.textContent = "Edit Customer";
      modal.style.display = "flex";
    })
    .catch((error) => {
      console.error("❌ Error loading customer:", error);
      showError("Error loading customer data");
    });
}

// Delete customer
async function deleteCustomer(id) {
  if (confirm("Are you sure you want to delete this customer?")) {
    try {
      await apiCall(`/customers/${id}`, { method: "DELETE" });
      loadCustomers();
      showSuccess("Customer deleted successfully");
    } catch (error) {
      showError("Error deleting customer");
    }
  }
}

// Close modal when clicking outside
document.addEventListener("click", function (event) {
  const modal = document.getElementById("customerModal");
  if (modal && event.target === modal) {
    closeCustomerModal();
  }
});

console.log("✅ customers.js ready!");
