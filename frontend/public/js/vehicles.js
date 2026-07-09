// frontend/public/js/vehicles.js

console.log("✅ vehicles.js loaded!");

document.addEventListener("DOMContentLoaded", function () {
  console.log("✅ DOM loaded for vehicles");
  if (!requireAuth()) return;
  updateUserDisplay();
  loadVehicles();
  loadCustomersForDropdown();

  const form = document.getElementById("vehicleForm");
  if (form) {
    form.addEventListener("submit", handleVehicleSubmit);
    console.log("✅ Vehicle form listener attached");
  }
});

// Load customers for dropdown
async function loadCustomersForDropdown() {
  console.log("🔄 Loading customers for dropdown...");
  try {
    const data = await apiCall("/customers");
    const customers = data.data || [];
    const select = document.getElementById("vehicle_customer_id");

    if (select) {
      select.innerHTML = '<option value="">Select Customer</option>';
      customers.forEach((customer) => {
        select.innerHTML += `
                    <option value="${customer.id}">${customer.first_name} ${customer.last_name}</option>
                `;
      });
      console.log("✅ Customers loaded for dropdown");
    }
  } catch (error) {
    console.error("❌ Error loading customers:", error);
  }
}

// Show Add Vehicle Modal
function showAddVehicle() {
  console.log("✅ Add Vehicle button clicked!");
  const modal = document.getElementById("vehicleModal");
  const form = document.getElementById("vehicleForm");
  const title = document.getElementById("modalTitle");

  if (!modal) {
    console.error("❌ Modal not found!");
    return;
  }

  form.reset();
  document.getElementById("vehicleId").value = "";
  title.textContent = "Add New Vehicle";
  modal.style.display = "flex";
  console.log("✅ Vehicle modal should be visible");
}

// Close Modal
function closeVehicleModal() {
  const modal = document.getElementById("vehicleModal");
  if (modal) {
    modal.style.display = "none";
    console.log("✅ Vehicle modal closed");
  }
}

// Load vehicles from API
async function loadVehicles() {
  console.log("🔄 Loading vehicles...");
  try {
    const data = await apiCall("/vehicles");
    const vehicles = data.data || [];
    renderVehicles(vehicles);
  } catch (error) {
    console.error("❌ Error loading vehicles:", error);
    document.getElementById("vehicleList").innerHTML =
      '<p class="text-muted">Error loading vehicles</p>';
  }
}

// Render vehicles table
function renderVehicles(vehicles) {
  const container = document.getElementById("vehicleList");

  if (!vehicles || vehicles.length === 0) {
    container.innerHTML =
      '<p class="text-muted">No vehicles found. Click "Add Vehicle" to add one.</p>';
    return;
  }

  let html = `
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Make</th>
                        <th>Model</th>
                        <th>Year</th>
                        <th>License Plate</th>
                        <th>Customer</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
    `;

  vehicles.forEach((vehicle) => {
    const customerName = vehicle.Customer
      ? `${vehicle.Customer.first_name} ${vehicle.Customer.last_name}`
      : "N/A";

    html += `
            <tr>
                <td>${vehicle.make}</td>
                <td>${vehicle.model}</td>
                <td>${vehicle.year}</td>
                <td>${vehicle.license_plate}</td>
                <td>${customerName}</td>
                <td>
                    <button class="btn btn-secondary btn-sm" onclick="editVehicle(${vehicle.id})">✏️ Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteVehicle(${vehicle.id})">🗑️ Delete</button>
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
async function handleVehicleSubmit(event) {
  event.preventDefault();
  console.log("✅ Vehicle form submitted");

  const id = document.getElementById("vehicleId").value;
  const data = {
    customer_id: parseInt(document.getElementById("vehicle_customer_id").value),
    make: document.getElementById("make").value.trim(),
    model: document.getElementById("model").value.trim(),
    year: parseInt(document.getElementById("year").value),
    license_plate: document.getElementById("license_plate").value.trim(),
    vin: document.getElementById("vin").value.trim(),
    color: document.getElementById("color").value.trim(),
    mileage: parseInt(document.getElementById("mileage").value) || 0,
    engine_type: document.getElementById("engine_type").value.trim(),
    transmission: document.getElementById("transmission").value,
  };

  if (
    !data.customer_id ||
    !data.make ||
    !data.model ||
    !data.year ||
    !data.license_plate
  ) {
    showError("Please fill in all required fields");
    return;
  }

  try {
    if (id) {
      await apiCall(`/vehicles/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      });
      showSuccess("Vehicle updated successfully");
    } else {
      await apiCall("/vehicles", {
        method: "POST",
        body: JSON.stringify(data),
      });
      showSuccess("Vehicle added successfully");
    }

    closeVehicleModal();
    loadVehicles();
  } catch (error) {
    console.error("❌ Error saving vehicle:", error);
    showError(error.message || "Error saving vehicle");
  }
}

// Edit vehicle
function editVehicle(id) {
  apiCall(`/vehicles/${id}`)
    .then((data) => {
      const vehicle = data.data;
      const modal = document.getElementById("vehicleModal");
      const title = document.getElementById("modalTitle");

      document.getElementById("vehicleId").value = vehicle.id;
      document.getElementById("vehicle_customer_id").value =
        vehicle.customer_id;
      document.getElementById("make").value = vehicle.make;
      document.getElementById("model").value = vehicle.model;
      document.getElementById("year").value = vehicle.year;
      document.getElementById("license_plate").value = vehicle.license_plate;
      document.getElementById("vin").value = vehicle.vin || "";
      document.getElementById("color").value = vehicle.color || "";
      document.getElementById("mileage").value = vehicle.mileage || 0;
      document.getElementById("engine_type").value = vehicle.engine_type || "";
      document.getElementById("transmission").value =
        vehicle.transmission || "";

      title.textContent = "Edit Vehicle";
      modal.style.display = "flex";
    })
    .catch((error) => {
      console.error("❌ Error loading vehicle:", error);
      showError("Error loading vehicle data");
    });
}

// Delete vehicle
async function deleteVehicle(id) {
  if (confirm("Are you sure you want to delete this vehicle?")) {
    try {
      await apiCall(`/vehicles/${id}`, { method: "DELETE" });
      loadVehicles();
      showSuccess("Vehicle deleted successfully");
    } catch (error) {
      showError("Error deleting vehicle");
    }
  }
}

// Close modal when clicking outside
document.addEventListener("click", function (event) {
  const modal = document.getElementById("vehicleModal");
  if (modal && event.target === modal) {
    closeVehicleModal();
  }
});

console.log("✅ vehicles.js ready!");
