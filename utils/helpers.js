const generateInvoiceNumber = () => {
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const random = Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, "0");
  return `INV-${year}${month}-${random}`;
};

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
};

const calculateTotal = (subtotal, taxRate = 0.08, discount = 0) => {
  const tax = subtotal * taxRate;
  const total = subtotal + tax - discount;
  return {
    subtotal,
    tax,
    discount,
    total: Math.max(0, total),
  };
};

const getPagination = (page = 1, limit = 10) => {
  const offset = (page - 1) * limit;
  return { offset, limit: parseInt(limit) };
};

const formatResponse = (success, message, data = null, error = null) => {
  return {
    success,
    message,
    ...(data && { data }),
    ...(error && { error }),
  };
};

module.exports = {
  generateInvoiceNumber,
  formatCurrency,
  calculateTotal,
  getPagination,
  formatResponse,
};
