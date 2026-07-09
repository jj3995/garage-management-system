// controllers/invoiceController.js
const { Invoice, Customer, Appointment } = require("../models");

const getInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.findAll({
      include: [
        { model: Customer, attributes: ["id", "first_name", "last_name"] },
        { model: Appointment, attributes: ["id", "appointment_date"] },
      ],
      order: [["created_at", "DESC"]],
    });
    res.json({ success: true, data: invoices });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const getInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findByPk(req.params.id, {
      include: [
        { model: Customer, attributes: ["id", "first_name", "last_name"] },
        { model: Appointment, attributes: ["id", "appointment_date"] },
      ],
    });
    if (!invoice)
      return res
        .status(404)
        .json({ success: false, message: "Invoice not found" });
    res.json({ success: true, data: invoice });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const createInvoice = async (req, res) => {
  console.log("📝 Creating invoice:", req.body);
  try {
    const {
      customer_id,
      appointment_id,
      subtotal,
      tax,
      discount,
      total,
      status,
      payment_method,
      due_date,
      notes,
    } = req.body;

    if (!customer_id || !subtotal || !total) {
      return res.status(400).json({
        success: false,
        message: "Customer, subtotal, and total are required",
      });
    }

    // Generate invoice number
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const random = Math.floor(Math.random() * 10000)
      .toString()
      .padStart(4, "0");
    const invoice_number = `INV-${year}${month}-${random}`;

    const invoice = await Invoice.create({
      customer_id: parseInt(customer_id),
      appointment_id: appointment_id ? parseInt(appointment_id) : null,
      invoice_number,
      subtotal: parseFloat(subtotal),
      tax: parseFloat(tax) || 0,
      discount: parseFloat(discount) || 0,
      total: parseFloat(total),
      status: status || "pending",
      payment_method: payment_method || null,
      due_date: due_date || null,
      notes: notes || null,
      created_by: req.user.id,
    });

    res
      .status(201)
      .json({ success: true, message: "Invoice created", data: invoice });
  } catch (error) {
    console.error("❌ Create invoice error:", error);
    res
      .status(500)
      .json({ success: false, message: error.message || "Server error" });
  }
};

const updateInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findByPk(req.params.id);
    if (!invoice)
      return res
        .status(404)
        .json({ success: false, message: "Invoice not found" });
    await invoice.update(req.body);
    res.json({ success: true, message: "Invoice updated", data: invoice });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const updateInvoiceStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const invoice = await Invoice.findByPk(req.params.id);
    if (!invoice)
      return res
        .status(404)
        .json({ success: false, message: "Invoice not found" });
    await invoice.update({ status });
    res.json({ success: true, message: "Status updated", data: invoice });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const deleteInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findByPk(req.params.id);
    if (!invoice)
      return res
        .status(404)
        .json({ success: false, message: "Invoice not found" });
    await invoice.destroy();
    res.json({ success: true, message: "Invoice deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = {
  getInvoices,
  getInvoice,
  createInvoice,
  updateInvoice,
  updateInvoiceStatus,
  deleteInvoice,
};
