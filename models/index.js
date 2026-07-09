const Sequelize = require("sequelize");
const sequelize = require("../config/database");

const User = require("./User")(sequelize, Sequelize.DataTypes);
const Customer = require("./Customer")(sequelize, Sequelize.DataTypes);
const Vehicle = require("./Vehicle")(sequelize, Sequelize.DataTypes);
const Service = require("./Service")(sequelize, Sequelize.DataTypes);
const Appointment = require("./Appointment")(sequelize, Sequelize.DataTypes);
const Inventory = require("./Inventory")(sequelize, Sequelize.DataTypes);
const Invoice = require("./Invoice")(sequelize, Sequelize.DataTypes);
const InvoiceItem = require("./InvoiceItem")(sequelize, Sequelize.DataTypes);

// ============================================
// ASSOCIATIONS
// ============================================

// User -> Customer
User.hasMany(Customer, { foreignKey: "created_by" });
Customer.belongsTo(User, { foreignKey: "created_by" });

// Customer -> Vehicle
Customer.hasMany(Vehicle, { foreignKey: "customer_id" });
Vehicle.belongsTo(Customer, { foreignKey: "customer_id" });

// Customer -> Appointment
Customer.hasMany(Appointment, { foreignKey: "customer_id" });
Appointment.belongsTo(Customer, { foreignKey: "customer_id" });

// Vehicle -> Appointment
Vehicle.hasMany(Appointment, { foreignKey: "vehicle_id" });
Appointment.belongsTo(Vehicle, { foreignKey: "vehicle_id" });

// Service -> Appointment
Service.hasMany(Appointment, { foreignKey: "service_id" });
Appointment.belongsTo(Service, { foreignKey: "service_id" });

// User -> Appointment (assigned_to)
User.hasMany(Appointment, {
  foreignKey: "assigned_to",
  as: "AssignedAppointments",
});
Appointment.belongsTo(User, { foreignKey: "assigned_to", as: "AssignedUser" });

// User -> Appointment (created_by)
User.hasMany(Appointment, {
  foreignKey: "created_by",
  as: "CreatedAppointments",
});
Appointment.belongsTo(User, { foreignKey: "created_by", as: "Creator" });

// Customer -> Invoice
Customer.hasMany(Invoice, { foreignKey: "customer_id" });
Invoice.belongsTo(Customer, { foreignKey: "customer_id" });

// Appointment -> Invoice
Appointment.hasOne(Invoice, { foreignKey: "appointment_id" });
Invoice.belongsTo(Appointment, { foreignKey: "appointment_id" });

// Invoice -> InvoiceItem
Invoice.hasMany(InvoiceItem, { foreignKey: "invoice_id" });
InvoiceItem.belongsTo(Invoice, { foreignKey: "invoice_id" });

// Service -> InvoiceItem
Service.hasMany(InvoiceItem, { foreignKey: "service_id" });
InvoiceItem.belongsTo(Service, { foreignKey: "service_id" });

// Inventory -> InvoiceItem
Inventory.hasMany(InvoiceItem, { foreignKey: "inventory_id" });
InvoiceItem.belongsTo(Inventory, { foreignKey: "inventory_id" });

module.exports = {
  sequelize,
  User,
  Customer,
  Vehicle,
  Service,
  Appointment,
  Inventory,
  Invoice,
  InvoiceItem,
};
