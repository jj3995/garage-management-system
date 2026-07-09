console.log("✅ appointments.js loaded!");

document.addEventListener("DOMContentLoaded", function () {
  if (!requireAuth()) return;
  updateUserDisplay();
  loadAppointments();
  loadDropdowns();
  const form = document.getElementById("appointmentForm");
  if (form) form.addEventListener("submit", handleAppointmentSubmit);
});

async function loadDropdowns() {
  try {
    const customers = await apiCall("/customers");
    const customerSelect = document.getElementById("appt_customer_id");
    customerSelect.innerHTML = '<option value="">Select Customer</option>';
    customers.data.forEach((c) => {
      customerSelect.innerHTML += `<option value="${c.id}">${c.first_name} ${c.last_name}</option>`;
    });

    const vehicles = await apiCall("/vehicles");
    const vehicleSelect = document.getElementById("appt_vehicle_id");
    vehicleSelect.innerHTML = '<option value="">Select Vehicle</option>';
    vehicles.data.forEach((v) => {
      vehicleSelect.innerHTML += `<option value="${v.id}">${v.make} ${v.model}</option>`;
    });

    const services = await apiCall("/services");
    const serviceSelect = document.getElementById("appt_service_id");
    serviceSelect.innerHTML = '<option value="">Select Service</option>';
    services.data.forEach((s) => {
      serviceSelect.innerHTML += `<option value="${s.id}">${s.name}</option>`;
    });
  } catch (error) {
    console.error("Error loading dropdowns:", error);
  }
}

function showAddAppointment() {
  document.getElementById("appointmentForm").reset();
  document.getElementById("appointmentId").value = "";
  document.getElementById("modalTitle").textContent = "New Appointment";
  document.getElementById("appointmentModal").style.display = "flex";
}

function closeAppointmentModal() {
  document.getElementById("appointmentModal").style.display = "none";
}

async function loadAppointments() {
  try {
    const data = await apiCall("/appointments");
    renderAppointments(data.data || []);
  } catch (error) {
    console.error("Error loading appointments:", error);
    document.getElementById("appointmentList").innerHTML =
      '<p class="text-muted">Error loading appointments</p>';
  }
}

function renderAppointments(appointments) {
  const container = document.getElementById("appointmentList");
  if (!appointments || appointments.length === 0) {
    container.innerHTML = '<p class="text-muted">No appointments found.</p>';
    return;
  }

  let html = `<div class="table-container"><table><thead><tr>
        <th>Customer</th><th>Vehicle</th><th>Service</th><th>Date</th><th>Time</th><th>Status</th><th>Actions</th>
    </tr></thead><tbody>`;

  appointments.forEach((a) => {
    const customer = a.Customer
      ? `${a.Customer.first_name} ${a.Customer.last_name}`
      : "N/A";
    const vehicle = a.Vehicle ? `${a.Vehicle.make} ${a.Vehicle.model}` : "N/A";
    const service = a.Service ? a.Service.name : "N/A";
    const statusClass =
      a.status === "completed"
        ? "badge-success"
        : a.status === "cancelled"
          ? "badge-danger"
          : "badge-info";

    html += `<tr>
            <td>${customer}</td>
            <td>${vehicle}</td>
            <td>${service}</td>
            <td>${a.appointment_date}</td>
            <td>${a.appointment_time}</td>
            <td><span class="badge ${statusClass}">${a.status}</span></td>
            <td>
                <button class="btn btn-primary btn-sm" onclick="viewAppointment(${a.id})">👁️ View</button>
                <button class="btn btn-secondary btn-sm" onclick="editAppointment(${a.id})">✏️ Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteAppointment(${a.id})">🗑️ Delete</button>
            </td>
        </tr>`;
  });

  html += `</tbody></table></div>`;
  container.innerHTML = html;
}

function viewAppointment(id) {
  window.location.href = `/appointments/${id}`;
}

async function handleAppointmentSubmit(e) {
  e.preventDefault();
  const id = document.getElementById("appointmentId").value;
  const data = {
    customer_id: parseInt(document.getElementById("appt_customer_id").value),
    vehicle_id: parseInt(document.getElementById("appt_vehicle_id").value),
    service_id:
      parseInt(document.getElementById("appt_service_id").value) || null,
    appointment_date: document.getElementById("appt_date").value,
    appointment_time: document.getElementById("appt_time").value,
    status: document.getElementById("appt_status").value || "scheduled",
    notes: document.getElementById("appt_notes").value.trim(),
  };

  if (
    !data.customer_id ||
    !data.vehicle_id ||
    !data.appointment_date ||
    !data.appointment_time
  ) {
    showError("Please fill in all required fields");
    return;
  }

  try {
    if (id) {
      await apiCall(`/appointments/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      });
      showSuccess("Appointment updated successfully");
    } else {
      await apiCall("/appointments", {
        method: "POST",
        body: JSON.stringify(data),
      });
      showSuccess("Appointment created successfully");
    }
    closeAppointmentModal();
    loadAppointments();
  } catch (error) {
    showError(error.message || "Error saving appointment");
  }
}

function editAppointment(id) {
  apiCall(`/appointments/${id}`)
    .then((data) => {
      const a = data.data;
      document.getElementById("appointmentId").value = a.id;
      document.getElementById("appt_customer_id").value = a.customer_id;
      document.getElementById("appt_vehicle_id").value = a.vehicle_id;
      document.getElementById("appt_service_id").value = a.service_id || "";
      document.getElementById("appt_date").value = a.appointment_date;
      document.getElementById("appt_time").value = a.appointment_time;
      document.getElementById("appt_status").value = a.status;
      document.getElementById("appt_notes").value = a.notes || "";
      document.getElementById("modalTitle").textContent = "Edit Appointment";
      document.getElementById("appointmentModal").style.display = "flex";
    })
    .catch((error) => showError("Error loading appointment"));
}

async function deleteAppointment(id) {
  if (confirm("Delete this appointment?")) {
    try {
      await apiCall(`/appointments/${id}`, { method: "DELETE" });
      loadAppointments();
      showSuccess("Appointment deleted successfully");
    } catch (error) {
      showError("Error deleting appointment");
    }
  }
}
