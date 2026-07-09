describe("Model Tests", () => {
  test("User model exists", () => {
    const { User } = require("../../models");
    expect(User).toBeDefined();
  });

  test("Customer model exists", () => {
    const { Customer } = require("../../models");
    expect(Customer).toBeDefined();
  });

  test("Vehicle model exists", () => {
    const { Vehicle } = require("../../models");
    expect(Vehicle).toBeDefined();
  });
});
