import { describe, it, expect } from "vitest";
import { validateIdTag } from "./validation.js";

describe("validateIdTag", () => {
  it("should reject an undefined idTag", () => {
    const idTag = undefined;
    expect(() => validateIdTag(idTag)).toThrow(
      expect.objectContaining({
        errorCode: "FormationViolation",
      }),
    );
  });

  it("should reject an invalid idTag type", () => {
    const idTag = 12345;
    expect(() => validateIdTag(idTag)).toThrow(
      expect.objectContaining({
        errorCode: "TypeConstraintViolation",
      }),
    );
  });

  it("should reject an empty string idTag", () => {
    const idTag = "";
    expect(() => validateIdTag(idTag)).toThrow(
      expect.objectContaining({
        errorCode: "PropertyConstraintViolation",
      }),
    );
  });

  it("should validate the number of characters", () => {
    const idTag = "RFID-123456789012345678901";
    expect(() => validateIdTag(idTag)).toThrow(
      expect.objectContaining({
        errorCode: "PropertyConstraintViolation",
      }),
    );
  });

  it("should return a correct idTag", () => {
    const idTag = "RFID-123456";
    expect(validateIdTag(idTag)).toBe(idTag);
  });

  it("should reject an idTag containing only whitespace", () => {
    expect(() => validateIdTag("   ")).toThrow(
      expect.objectContaining({
        errorCode: "PropertyConstraintViolation",
      }),
    );
  });
});
