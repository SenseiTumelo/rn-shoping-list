import { validateCategory } from "../validateCategory";

describe("validateCategory", () => {
  it("returns null for a valid, new name", () => {
    expect(validateCategory("Snacks", ["Dairy", "Produce"])).toBeNull();
  });

  it("rejects an empty name or only spaces", () => {
    expect(validateCategory("", [])).toBe("Category name can't be empty.");
    expect(validateCategory("   ", [])).toBe("Category name can't be empty.");
  });

  it("rejects names longer than 20 characters", () => {
    expect(validateCategory("a".repeat(21), [])).toBe(
      "Category name must be 20 characters or less."
    );
  });

  it("accepts a name of exactly 20 characters", () => {
    expect(validateCategory("a".repeat(20), [])).toBeNull();
  });

  it("rejects a name that already exists, ignoring case and spaces", () => {
    expect(validateCategory("  dairy ", ["Dairy"])).toBe(
      "A category with this name already exists."
    );
  });
});