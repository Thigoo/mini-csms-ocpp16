import { describe, expect, it } from "vitest";
import { OcppError } from "./ocpp.error.js";

describe("OcppError", () => {
  it("should store the error message", () => {
    const error = new OcppError("FormationViolation", "Invalid payload");
    expect(error.message).toBe("Invalid payload");
  });

  it("should store the OCPP error code", () => {
    const error = new OcppError("FormationViolation", "Invalid payload");
    expect(error.errorCode).toBe("FormationViolation");
  });

  it("should use empty details when none are providade", () => {
    const error = new OcppError("FormationViolation", "Invalid payload");
    expect(error.details).toEqual({});
  });

  it("should store custom error details", () => {
    const error = new OcppError("TypeConstraintViolation", "Invalid idTag", {
      field: "idTag",
      received: 12345,
    });

    expect(error.details).toEqual({
      field: "idTag",
      received: 12345,
    });
  });
});
