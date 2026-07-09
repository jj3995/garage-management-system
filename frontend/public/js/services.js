// frontend/public/js/services.js

console.log("✅ services.js loaded!");

document.addEventListener("DOMContentLoaded", function () {
  console.log("✅ DOM loaded for services");
  if (!requireAuth()) return;
  updateUserDisplay();
  loadServices();

  const form = document.getElementById("serviceForm");
  if (form) {
    form.addEventListener("submit", handleServiceSubmit);
    console.log("✅ Service form listener attached");
  }
});

// Show Add Service Modal
function showAddService() {
  console.log("✅ Add Service button clicked!");
  const modal = document.getElementById("serviceModal");
  const form = document.getElementById("serviceForm");
  const title = document.getElementById("modalTitle");

  if (!modal) {
    console.error("❌ Modal not found!");
    return;
  }

  form.reset();
  document.getElementById("serviceId").value = "";
  title.textContent = "Add New Service";
  modal.style.display = "flex";
  console.log("✅ Service modal should be visible");
}

// Close Modal
function closeServiceModal() {
  const modal = document.getElementById("serviceModal");
  if (modal) {
    modal.style.display = "none";
    console.log("✅ Service modal closed");
  }
}

// Load services from API
async function loadServices() {
  console.log("🔄 Loading services...");
  try {
    const data = await apiCall("/services");
    const services = data.data || [];
    renderServices(services);
  } catch (error) {
    console.error("❌ Error loading services:", error);
    document.getElementById("serviceList").innerHTML =
      '<p class="text-muted">Error loading services</p>';
  }
}

// Render services table
function renderServices(services) {
  const container = document.getElementById("serviceList");

  if (!services || services.length === 0) {
    container.innerHTML =
      '<p class="text-muted">No services found. Click "Add Service" to add one.</p>';
    return;
  }

  let html = `
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Price</th>
                        <th>Type</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
    `;

  services.forEach((service) => {
    html += `
            <tr>
                <td>${service.name}</td>
                <td>${service.description || "N/A"}</td>
                <td>$${service.base_price}</td>
                <td>${service.service_type || "N/A"}</td>
                <td>
                    <button class="btn btn-secondary btn-sm" onclick="editService(${service.id})">✏️ Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteService(${service.id})">🗑️ Delete</button>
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
async function handleServiceSubmit(event) {
  event.preventDefault();
  console.log("✅ Service form submitted");

  const id = document.getElementById("serviceId").value;
  const data = {
    name: document.getElementById("service_name").value.trim(),
    description: document.getElementById("service_description").value.trim(),
    base_price: parseFloat(document.getElementById("service_price").value),
    estimated_hours:
      parseFloat(document.getElementById("service_hours").value) || null,
    service_type: document.getElementById("service_type").value,
    category: document.getElementById("service_category").value.trim(),
  };

  if (!data.name || !data.base_price) {
    showError("Please fill in all required fields");
    return;
  }

  try {
    if (id) {
      await apiCall(`/services/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      });
      showSuccess("Service updated successfully");
    } else {
      await apiCall("/services", {
        method: "POST",
        body: JSON.stringify(data),
      });
      showSuccess("Service added successfully");
    }

    closeServiceModal();
    loadServices();
  } catch (error) {
    console.error("❌ Error saving service:", error);
    showError(error.message || "Error saving service");
  }
}

// Edit service
function editService(id) {
  apiCall(`/services/${id}`)
    .then((data) => {
      const service = data.data;
      const modal = document.getElementById("serviceModal");
      const title = document.getElementById("modalTitle");

      document.getElementById("serviceId").value = service.id;
      document.getElementById("service_name").value = service.name;
      document.getElementById("service_description").value =
        service.description || "";
      document.getElementById("service_price").value = service.base_price;
      document.getElementById("service_hours").value =
        service.estimated_hours || "";
      document.getElementById("service_type").value =
        service.service_type || "";
      document.getElementById("service_category").value =
        service.category || "";

      title.textContent = "Edit Service";
      modal.style.display = "flex";
    })
    .catch((error) => {
      console.error("❌ Error loading service:", error);
      showError("Error loading service data");
    });
}

// Delete service
async function deleteService(id) {
  if (confirm("Are you sure you want to delete this service?")) {
    try {
      await apiCall(`/services/${id}`, { method: "DELETE" });
      loadServices();
      showSuccess("Service deleted successfully");
    } catch (error) {
      showError("Error deleting service");
    }
  }
}

// Close modal when clicking outside
document.addEventListener("click", function (event) {
  const modal = document.getElementById("serviceModal");
  if (modal && event.target === modal) {
    closeServiceModal();
  }
});

console.log("✅ services.js ready!");
