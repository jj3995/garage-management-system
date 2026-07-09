const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");
const path = require("path");
require("dotenv").config();

const sequelize = require("./config/database");

// Import Routes
const authRoutes = require("./routes/authRoutes");
const customerRoutes = require("./routes/customerRoutes");
const vehicleRoutes = require("./routes/vehicleRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const inventoryRoutes = require("./routes/inventoryRoutes");
const invoiceRoutes = require("./routes/invoiceRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Security Middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5000",
    credentials: true,
  }),
);

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    success: false,
    message: "Too many requests from this IP, please try again later.",
  },
});
app.use("/api", limiter);

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));

// Serve static files
app.use(express.static(path.join(__dirname, "frontend/public")));

// ============================================
// API ROUTES
// ============================================
app.use("/api/auth", authRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/invoices", invoiceRoutes);

// Health Check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    status: "OK",
    timestamp: new Date().toISOString(),
    message: "Garage Management System API is running",
    database: process.env.DB_NAME,
  });
});

// ============================================
// HTML PAGE ROUTES
// ============================================
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend/views/index.html"));
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend/views/login.html"));
});

app.get("/register", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend/views/register.html"));
});

app.get("/dashboard", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend/views/dashboard.html"));
});

app.get("/customers", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend/views/customers.html"));
});

app.get("/vehicles", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend/views/vehicles.html"));
});

app.get("/appointments", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend/views/appointments.html"));
});

app.get("/services", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend/views/services.html"));
});

app.get("/inventory", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend/views/inventory.html"));
});

app.get("/invoices", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend/views/invoices.html"));
});

// 404 Handler
app.use((req, res) => {
  res
    .status(404)
    .json({
      success: false,
      message: `Route ${req.method} ${req.url} not found`,
    });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("❌ Error:", err.message);
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Server Error" });
});

// Start server
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connection established successfully.");
    console.log(`📁 Database: ${process.env.DB_NAME}`);

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`📝 Health Check: http://localhost:${PORT}/api/health`);
      console.log(`🌐 Open browser: http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Unable to connect to the database:", error.message);
    process.exit(1);
  }
};

startServer();

module.exports = app;
