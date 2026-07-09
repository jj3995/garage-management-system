module.exports = {
  app: {
    name: "Garage Management System",
    version: "1.0.0",
    env: process.env.NODE_ENV || "development",
    port: process.env.PORT || 5000,
  },
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true,
  },
  rateLimit: {
    windowMs: 15 * 60 * 1000,
    max: 100,
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRE || "7d",
  },
  bcrypt: {
    saltRounds: parseInt(process.env.SALT_ROUNDS) || 10,
  },
  pagination: {
    defaultLimit: 10,
    maxLimit: 100,
  },
};
