import { describe, it, expect } from "vitest";
import { isValidIdTag } from "./validation.js";

describe("isValidIdTag", () => {
  it("should accept a valid RFID tag", () => {
    expect(isValidIdTag("RFID-123456")).toBe(true);
  });

  it("should reject an empty string", () => {
    expect(isValidIdTag("")).toBe(false);
  });

  it("should reject a non-string value", () => {
    expect(isValidIdTag(123456)).toBe(false);
  });

  it("should reject a string containing only whitespace", () => {
    expect(isValidIdTag("   ")).toBe(false);
  });

  it("should reject a string longer than 20 characters", () => {
    expect(isValidIdTag("123456789012345678901")).toBe(false);
  });
});
