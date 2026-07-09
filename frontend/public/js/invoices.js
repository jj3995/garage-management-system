// frontend/public/js/invoices.js

console.log("✅ invoices.js loaded!");

document.addEventListener("DOMContentLoaded", function () {
  console.log("✅ DOM loaded for invoices");
  if (!requireAuth()) return;
  updateUserDisplay();
  loadInvoices();
  loadDropdowns();

  const form = document.getElementById("invoiceForm");
  if (form) {
    form.addEventListener("submit", handleInvoiceSubmit);
    console.log("✅ Invoice form listener attached");
  }
});

// Load dropdowns
async function loadDropdowns() {
  console.log("🔄 Loading dropdowns...");
  try {
    const customerSelect = document.getElementById("inv_customer_id");
    const apptSelect = document.getElementById("inv_appointment_id");

    if (!customerSelect || !apptSelect) {
      console.error("❌ Dropdown elements not found");
      return;
    }

    // Load customers
    const customers = await apiCall("/customers");
    customerSelect.innerHTML = '<option value="">Select Customer</option>';
    customers.data.forEach((c) => {
      customerSelect.innerHTML += `<option value="${c.id}">${c.first_name} ${c.last_name}</option>`;
    });

    // Load appointments
    const appointments = await apiCall("/appointments");
    apptSelect.innerHTML = '<option value="">Select Appointment</option>';
    appointments.data.forEach((a) => {
      const date = a.appointment_date || "N/A";
      apptSelect.innerHTML += `<option value="${a.id}">${date} - ${a.appointment_time || "N/A"}</option>`;
    });

    console.log("✅ Dropdowns loaded successfully");
  } catch (error) {
    console.error("❌ Error loading dropdowns:", error);
  }
}

// Show Add Invoice Modal
function showAddInvoice() {
  console.log("✅ Add Invoice button clicked!");
  const modal = document.getElementById("invoiceModal");
  const form = document.getElementById("invoiceForm");
  const title = document.getElementById("modalTitle");

  if (!modal) {
    console.error("❌ Modal not found!");
    return;
  }

  form.reset();
  document.getElementById("invoiceId").value = "";
  title.textContent = "New Invoice";
  modal.style.display = "flex";
  console.log("✅ Invoice modal should be visible");
}

// Close Modal
function closeInvoiceModal() {
  const modal = document.getElementById("invoiceModal");
  if (modal) {
    modal.style.display = "none";
    console.log("✅ Invoice modal closed");
  }
}

// Load invoices from API
async function loadInvoices() {
  console.log("🔄 Loading invoices...");
  try {
    const data = await apiCall("/invoices");
    const invoices = data.data || [];
    renderInvoices(invoices);
  } catch (error) {
    console.error("❌ Error loading invoices:", error);
    document.getElementById("invoiceList").innerHTML =
      '<p class="text-muted">Error loading invoices</p>';
  }
}

// Render invoices table
function renderInvoices(invoices) {
  const container = document.getElementById("invoiceList");

  if (!invoices || invoices.length === 0) {
    container.innerHTML =
      '<p class="text-muted">No invoices found. Click "New Invoice" to add one.</p>';
    return;
  }

  let html = `
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Invoice #</th>
                        <th>Customer</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
    `;

  invoices.forEach((inv) => {
    const customer = inv.Customer
      ? `${inv.Customer.first_name} ${inv.Customer.last_name}`
      : "N/A";
    const statusClass =
      inv.status === "paid"
        ? "badge-success"
        : inv.status === "cancelled"
          ? "badge-danger"
          : "badge-info";

    html += `
            <tr>
                <td>${inv.invoice_number}</td>
                <td>${customer}</td>
                <td>$${inv.total}</td>
                <td><span class="badge ${statusClass}">${inv.status}</span></td>
                <td>${new Date(inv.created_at).toLocaleDateString()}</td>
                <td>
                    <button class="btn btn-secondary btn-sm" onclick="editInvoice(${inv.id})">✏️ Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteInvoice(${inv.id})">🗑️ Delete</button>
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
async function handleInvoiceSubmit(event) {
  event.preventDefault();
  console.log("✅ Invoice form submitted");

  const id = document.getElementById("invoiceId").value;
  const data = {
    customer_id: parseInt(document.getElementById("inv_customer_id").value),
    appointment_id:
      parseInt(document.getElementById("inv_appointment_id").value) || null,
    subtotal: parseFloat(document.getElementById("subtotal").value),
    tax: parseFloat(document.getElementById("tax").value) || 0,
    discount: parseFloat(document.getElementById("discount").value) || 0,
    total: parseFloat(document.getElementById("total").value),
    status: document.getElementById("inv_status").value || "pending",
    payment_method: document.getElementById("payment_method").value,
    due_date: document.getElementById("due_date").value || null,
    notes: document.getElementById("inv_notes").value.trim(),
  };

  if (!data.customer_id || !data.subtotal || !data.total) {
    showError("Please fill in all required fields");
    return;
  }

  try {
    if (id) {
      await apiCall(`/invoices/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      });
      showSuccess("Invoice updated successfully");
    } else {
      await apiCall("/invoices", {
        method: "POST",
        body: JSON.stringify(data),
      });
      showSuccess("Invoice created successfully");
    }

    closeInvoiceModal();
    loadInvoices();
  } catch (error) {
    console.error("❌ Error saving invoice:", error);
    showError(error.message || "Error saving invoice");
  }
}

// Edit invoice
function editInvoice(id) {
  apiCall(`/invoices/${id}`)
    .then((data) => {
      const inv = data.data;
      const modal = document.getElementById("invoiceModal");
      const title = document.getElementById("modalTitle");

      document.getElementById("invoiceId").value = inv.id;
      document.getElementById("inv_customer_id").value = inv.customer_id;
      document.getElementById("inv_appointment_id").value =
        inv.appointment_id || "";
      document.getElementById("subtotal").value = inv.subtotal;
      document.getElementById("tax").value = inv.tax;
      document.getElementById("discount").value = inv.discount;
      document.getElementById("total").value = inv.total;
      document.getElementById("inv_status").value = inv.status;
      document.getElementById("payment_method").value =
        inv.payment_method || "";
      document.getElementById("due_date").value = inv.due_date || "";
      document.getElementById("inv_notes").value = inv.notes || "";

      title.textContent = "Edit Invoice";
      modal.style.display = "flex";
    })
    .catch((error) => {
      console.error("❌ Error loading invoice:", error);
      showError("Error loading invoice data");
    });
}

// Delete invoice
async function deleteInvoice(id) {
  if (confirm("Are you sure you want to delete this invoice?")) {
    try {
      await apiCall(`/invoices/${id}`, { method: "DELETE" });
      loadInvoices();
      showSuccess("Invoice deleted successfully");
    } catch (error) {
      showError("Error deleting invoice");
    }
  }
}

// Close modal when clicking outside
document.addEventListener("click", function (event) {
  const modal = document.getElementById("invoiceModal");
  if (modal && event.target === modal) {
    closeInvoiceModal();
  }
});

console.log("✅ invoices.js ready!");
