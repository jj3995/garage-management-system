// frontend/public/js/dashboard.js

console.log("✅ dashboard.js loaded!");

document.addEventListener("DOMContentLoaded", function () {
  console.log("✅ DOM loaded for dashboard");
  if (!requireAuth()) return;
  updateUserDisplay();
  loadDashboardData();
});

async function loadDashboardData() {
  console.log("🔄 Loading dashboard data...");
  try {
    // Show loading states
    document.getElementById("recentAppointments").innerHTML =
      '<p class="text-muted">Loading...</p>';
    document.getElementById("lowStockItems").innerHTML =
      '<p class="text-muted">Loading...</p>';

    // Load stats
    await loadStats();

    // Load recent appointments
    await loadRecentAppointments();

    // Load low stock items
    await loadLowStockItems();

    console.log("✅ Dashboard loaded successfully");
  } catch (error) {
    console.error("❌ Error loading dashboard:", error);
    document.getElementById("recentAppointments").innerHTML =
      '<p class="text-muted">Error loading data</p>';
    document.getElementById("lowStockItems").innerHTML =
      '<p class="text-muted">Error loading data</p>';
  }
}

async function loadStats() {
  try {
    const data = await apiCall("/dashboard/stats");
    if (data && data.data) {
      document.getElementById("totalCustomers").textContent =
        data.data.stats.totalCustomers || 0;
      document.getElementById("totalVehicles").textContent =
        data.data.stats.totalVehicles || 0;
      document.getElementById("todayAppointments").textContent =
        data.data.stats.todayAppointments || 0;
      document.getElementById("revenue").textContent =
        "$" + (data.data.stats.monthlyRevenue || 0);
    }
  } catch (error) {
    console.error("Error loading stats:", error);
    document.getElementById("totalCustomers").textContent = "0";
    document.getElementById("totalVehicles").textContent = "0";
    document.getElementById("todayAppointments").textContent = "0";
    document.getElementById("revenue").textContent = "$0";
  }
}

async function loadRecentAppointments() {
  try {
    const data = await apiCall("/appointments?limit=5");
    const appointments = data.data || [];

    if (appointments.length === 0) {
      document.getElementById("recentAppointments").innerHTML =
        '<p class="text-muted">No recent appointments</p>';
      return;
    }

    let html = `
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Customer</th>
                            <th>Vehicle</th>
                            <th>Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
        `;

    appointments.slice(0, 5).forEach((app) => {
      const customer = app.Customer
        ? `${app.Customer.first_name} ${app.Customer.last_name}`
        : "N/A";
      const vehicle = app.Vehicle
        ? `${app.Vehicle.make} ${app.Vehicle.model}`
        : "N/A";

      html += `
                <tr>
                    <td>${customer}</td>
                    <td>${vehicle}</td>
                    <td>${app.appointment_date || "N/A"}</td>
                    <td><span class="badge badge-info">${app.status || "scheduled"}</span></td>
                </tr>
            `;
    });

    html += `
                    </tbody>
                </table>
            </div>
        `;

    document.getElementById("recentAppointments").innerHTML = html;
  } catch (error) {
    console.error("Error loading appointments:", error);
    document.getElementById("recentAppointments").innerHTML =
      '<p class="text-muted">No recent appointments</p>';
  }
}

async function loadLowStockItems() {
  try {
    const data = await apiCall("/inventory?limit=5");
    const items = data.data || [];
    const lowStockItems = items.filter((item) => item.quantity < 10);

    if (lowStockItems.length === 0) {
      document.getElementById("lowStockItems").innerHTML =
        '<p class="text-muted">All items have sufficient stock</p>';
      return;
    }

    let html = `
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Item</th>
                            <th>Quantity</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
        `;

    lowStockItems.slice(0, 5).forEach((item) => {
      html += `
                <tr>
                    <td>${item.part_name}</td>
                    <td>${item.quantity}</td>
                    <td><span class="badge badge-danger">Low Stock</span></td>
                </tr>
            `;
    });

    html += `
                    </tbody>
                </table>
            </div>
        `;

    document.getElementById("lowStockItems").innerHTML = html;
  } catch (error) {
    console.error("Error loading inventory:", error);
    document.getElementById("lowStockItems").innerHTML =
      '<p class="text-muted">No inventory data</p>';
  }
}
