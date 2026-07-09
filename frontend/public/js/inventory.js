// frontend/public/js/inventory.js

console.log("✅ inventory.js loaded!");

document.addEventListener("DOMContentLoaded", function () {
  console.log("✅ DOM loaded for inventory");
  if (!requireAuth()) return;
  updateUserDisplay();
  loadInventory();

  const form = document.getElementById("inventoryForm");
  if (form) {
    form.addEventListener("submit", handleInventorySubmit);
    console.log("✅ Inventory form listener attached");
  }
});

// Show Add Item Modal
function showAddItem() {
  console.log("✅ Add Item button clicked!");
  const modal = document.getElementById("inventoryModal");
  const form = document.getElementById("inventoryForm");
  const title = document.getElementById("modalTitle");

  if (!modal) {
    console.error("❌ Modal not found!");
    return;
  }

  form.reset();
  document.getElementById("itemId").value = "";
  title.textContent = "Add Inventory Item";
  modal.style.display = "flex";
  console.log("✅ Inventory modal should be visible");
}

// Close Modal
function closeInventoryModal() {
  const modal = document.getElementById("inventoryModal");
  if (modal) {
    modal.style.display = "none";
    console.log("✅ Inventory modal closed");
  }
}

// Load inventory from API
async function loadInventory() {
  console.log("🔄 Loading inventory...");
  try {
    const data = await apiCall("/inventory");
    const items = data.data || [];
    renderInventory(items);
  } catch (error) {
    console.error("❌ Error loading inventory:", error);
    document.getElementById("inventoryList").innerHTML =
      '<p class="text-muted">Error loading inventory</p>';
  }
}

// Render inventory table
function renderInventory(items) {
  const container = document.getElementById("inventoryList");

  if (!items || items.length === 0) {
    container.innerHTML =
      '<p class="text-muted">No inventory items found. Click "Add Item" to add one.</p>';
    return;
  }

  let html = `
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Part Name</th>
                        <th>Part Number</th>
                        <th>Category</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
    `;

  items.forEach((item) => {
    const lowStock = item.quantity < 5 ? "badge-danger" : "badge-success";
    html += `
            <tr>
                <td>${item.part_name}</td>
                <td>${item.part_number}</td>
                <td>${item.category || "N/A"}</td>
                <td><span class="badge ${lowStock}">${item.quantity}</span></td>
                <td>$${item.unit_price}</td>
                <td>
                    <button class="btn btn-secondary btn-sm" onclick="editItem(${item.id})">✏️ Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteItem(${item.id})">🗑️ Delete</button>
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
async function handleInventorySubmit(event) {
  event.preventDefault();
  console.log("✅ Inventory form submitted");

  const id = document.getElementById("itemId").value;
  const data = {
    part_name: document.getElementById("part_name").value.trim(),
    part_number: document.getElementById("part_number").value.trim(),
    category: document.getElementById("category").value.trim(),
    quantity: parseInt(document.getElementById("quantity").value) || 0,
    min_quantity: parseInt(document.getElementById("min_quantity").value) || 5,
    max_quantity:
      parseInt(document.getElementById("max_quantity").value) || 100,
    unit_price: parseFloat(document.getElementById("unit_price").value),
    supplier: document.getElementById("supplier").value.trim(),
    location: document.getElementById("location").value.trim(),
  };

  if (!data.part_name || !data.part_number || !data.unit_price) {
    showError("Please fill in all required fields");
    return;
  }

  try {
    if (id) {
      await apiCall(`/inventory/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      });
      showSuccess("Inventory item updated successfully");
    } else {
      await apiCall("/inventory", {
        method: "POST",
        body: JSON.stringify(data),
      });
      showSuccess("Inventory item added successfully");
    }

    closeInventoryModal();
    loadInventory();
  } catch (error) {
    console.error("❌ Error saving inventory item:", error);
    showError(error.message || "Error saving inventory item");
  }
}

// Edit item
function editItem(id) {
  apiCall(`/inventory/${id}`)
    .then((data) => {
      const item = data.data;
      const modal = document.getElementById("inventoryModal");
      const title = document.getElementById("modalTitle");

      document.getElementById("itemId").value = item.id;
      document.getElementById("part_name").value = item.part_name;
      document.getElementById("part_number").value = item.part_number;
      document.getElementById("category").value = item.category || "";
      document.getElementById("quantity").value = item.quantity;
      document.getElementById("min_quantity").value = item.min_quantity;
      document.getElementById("max_quantity").value = item.max_quantity;
      document.getElementById("unit_price").value = item.unit_price;
      document.getElementById("supplier").value = item.supplier || "";
      document.getElementById("location").value = item.location || "";

      title.textContent = "Edit Inventory Item";
      modal.style.display = "flex";
    })
    .catch((error) => {
      console.error("❌ Error loading inventory item:", error);
      showError("Error loading inventory item data");
    });
}

// Delete item
async function deleteItem(id) {
  if (confirm("Are you sure you want to delete this inventory item?")) {
    try {
      await apiCall(`/inventory/${id}`, { method: "DELETE" });
      loadInventory();
      showSuccess("Inventory item deleted successfully");
    } catch (error) {
      showError("Error deleting inventory item");
    }
  }
}

// Close modal when clicking outside
document.addEventListener("click", function (event) {
  const modal = document.getElementById("inventoryModal");
  if (modal && event.target === modal) {
    closeInventoryModal();
  }
});

console.log("✅ inventory.js ready!");
