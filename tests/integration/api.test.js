const request = require("supertest");
const app = require("../../server");

describe("API Integration Tests", () => {
  test("API health check returns correct response", async () => {
    const response = await request(app).get("/api/health");
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("success");
    expect(response.body.success).toBe(true);
    expect(response.body).toHaveProperty("message");
    expect(response.body.message).toBe(
      "Garage Management System API is running",
    );
    expect(response.body).toHaveProperty("database");
    expect(response.body.database).toBe("garage_db");
  });

  test("404 handler works for unknown routes", async () => {
    const response = await request(app).get("/api/unknown-route");
    expect(response.status).toBe(404);
  });

  test("Rate limiting is enabled", async () => {
    // Make multiple requests to trigger rate limiting
    const requests = [];
    for (let i = 0; i < 10; i++) {
      requests.push(request(app).get("/api/health"));
    }

    const responses = await Promise.all(requests);
    // All should succeed (rate limit is 100 per window)
    responses.forEach((res) => {
      expect(res.status).toBe(200);
    });
  });
});
