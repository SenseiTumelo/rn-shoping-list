import { parseQuantity } from "../parseQuantity";

describe("parseQuantity", () => {
  it("converts valid text to a number", () => {
    expect(parseQuantity("3")).toBe(3);
    expect(parseQuantity("12")).toBe(12);
  });

  it("falls back to 1 for text that is not a number", () => {
    expect(parseQuantity("abc")).toBe(1);
    expect(parseQuantity("")).toBe(1);
  });

  it("falls back to 1 for zero and negative numbers", () => {
    expect(parseQuantity("0")).toBe(1);
    expect(parseQuantity("-4")).toBe(1);
  });
});