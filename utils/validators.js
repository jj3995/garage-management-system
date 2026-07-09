const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const isValidPhone = (phone) => {
  const phoneRegex = /^[0-9+\-\s()]+$/;
  return phoneRegex.test(phone);
};

const isValidVIN = (vin) => {
  return vin && vin.length === 17;
};

const isValidLicensePlate = (plate) => {
  return plate && plate.length >= 2 && plate.length <= 20;
};

const isValidDateRange = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  return start <= end;
};

module.exports = {
  isValidEmail,
  isValidPhone,
  isValidVIN,
  isValidLicensePlate,
  isValidDateRange,
};
