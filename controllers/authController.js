const jwt = require("jsonwebtoken");
const { User } = require("../models");
const { logger } = require("../middleware/logger");
const { Op } = require("sequelize");

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE || "7d" },
  );
};

const register = async (req, res) => {
  console.log("📝 Registration attempt:", req.body);
  try {
    const { username, email, password, full_name, role, phone } = req.body;

    if (!username || !email || !password || !full_name) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existingUser = await User.findOne({
      where: {
        [Op.or]: [{ username }, { email }],
      },
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Username or email already exists",
      });
    }

    const user = await User.create({
      username,
      email,
      password_hash: password,
      full_name,
      role: role || "staff",
      phone: phone || null,
    });

    const token = generateToken(user);
    logger.info(`New user registered: ${username}`);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: { user: user.toJSON(), token },
    });
  } catch (error) {
    console.error("❌ Registration error:", error);
    logger.error(`Registration error: ${error.message}`);
    res.status(500).json({
      success: false,
      message: "Server error during registration",
    });
  }
};

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "Username and password are required",
      });
    }

    const user = await User.findOne({
      where: { username },
      attributes: { include: ["password_hash"] },
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    if (!user.is_active) {
      return res.status(401).json({
        success: false,
        message: "Account is deactivated",
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    await user.update({ last_login: new Date() });

    const token = generateToken(user);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    logger.info(`User logged in: ${username}`);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: { user: user.toJSON(), token },
    });
  } catch (error) {
    console.error("❌ Login error:", error);
    logger.error(`Login error: ${error.message}`);
    res.status(500).json({
      success: false,
      message: "Server error during login",
    });
  }
};

const getMe = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ["password_hash"] },
    });
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    logger.error(`Get profile error: ${error.message}`);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const logout = async (req, res) => {
  try {
    res.clearCookie("token");
    logger.info(`User logged out: ${req.user.username}`);
    res.status(200).json({ success: true, message: "Logged out successfully" });
  } catch (error) {
    logger.error(`Logout error: ${error.message}`);
    res
      .status(500)
      .json({ success: false, message: "Server error during logout" });
  }
};

module.exports = { register, login, getMe, logout };
