const request = require("supertest");
const app = require("../../server");

describe("Auth API Integration Tests", () => {
  test("Health check endpoint works", async () => {
    const response = await request(app).get("/api/health");
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });

  test("Login endpoint requires credentials", async () => {
    const response = await request(app).post("/api/auth/login").send({});
    expect(response.status).toBe(400);
  });
});
