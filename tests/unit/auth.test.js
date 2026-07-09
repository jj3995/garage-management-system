describe("Authentication Tests", () => {
  test("Password hashing works", async () => {
    const bcrypt = require("bcryptjs");
    const password = "test123";
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    const isValid = await bcrypt.compare(password, hash);
    expect(isValid).toBe(true);
  });

  test("JWT token generation works", () => {
    const jwt = require("jsonwebtoken");
    const payload = { id: 1, username: "testuser" };
    const token = jwt.sign(payload, "testsecret");
    const decoded = jwt.verify(token, "testsecret");
    expect(decoded.id).toBe(1);
    expect(decoded.username).toBe("testuser");
  });
});
