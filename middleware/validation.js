const { body, param, query, validationResult } = require("express-validator");

const validateUser = {
  register: [
    body("username")
      .isLength({ min: 3, max: 50 })
      .isAlphanumeric()
      .withMessage("Username must be 3-50 characters and alphanumeric"),
    body("email").isEmail().withMessage("Please provide a valid email"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
    body("full_name").notEmpty().withMessage("Full name is required"),
  ],
  login: [
    body("username").notEmpty().withMessage("Username is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
};

const validateCustomer = {
  create: [
    body("first_name").notEmpty().withMessage("First name is required"),
    body("last_name").notEmpty().withMessage("Last name is required"),
    body("email")
      .optional()
      .isEmail()
      .withMessage("Please provide a valid email"),
    body("phone").notEmpty().withMessage("Phone number is required"),
  ],
};

const validateVehicle = {
  create: [
    body("make").notEmpty().withMessage("Make is required"),
    body("model").notEmpty().withMessage("Model is required"),
    body("year")
      .isInt({ min: 1900, max: new Date().getFullYear() + 1 })
      .withMessage("Please provide a valid year"),
    body("license_plate").notEmpty().withMessage("License plate is required"),
  ],
};

const validateAppointment = {
  create: [
    body("customer_id").isInt().withMessage("Customer ID is required"),
    body("vehicle_id").isInt().withMessage("Vehicle ID is required"),
    body("appointment_date")
      .isDate()
      .withMessage("Valid appointment date is required"),
    body("appointment_time")
      .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
      .withMessage("Valid appointment time is required (HH:MM)"),
  ],
};

const validate = (validations) => {
  return async (req, res, next) => {
    await Promise.all(validations.map((validation) => validation.run(req)));

    const errors = validationResult(req);
    if (errors.isEmpty()) {
      return next();
    }

    res.status(400).json({
      success: false,
      errors: errors.array(),
    });
  };
};

module.exports = {
  validateUser,
  validateCustomer,
  validateVehicle,
  validateAppointment,
  validate,
};
