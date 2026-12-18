import { describe, it, expect } from "vitest";
import { validateStartTransactionRequest } from "./validation.js";

describe("validateStartTransactionRequest", () => {
  const validPayload = {
    connectorId: 1,
    idTag: "RFID-123456",
    meterStart: 12500,
    timestamp: "2026-12-14T15:00:00.000Z",
  };

  it("should accept a valid StartTransaction request", () => {
    const result = validateStartTransactionRequest(validPayload);

    expect(result).toEqual(validPayload);
  });

  it("should reject an invalid connectorId type", () => {
    expect(() =>
      validateStartTransactionRequest({
        ...validPayload,
        connectorId: "1",
      }),
    ).toThrow(
      expect.objectContaining({ errorCode: "TypeConstraintViolation" }),
    );
  });

  it("should reject a connectorId value equal to zero", () => {
    expect(() =>
      validateStartTransactionRequest({
        ...validPayload,
        connectorId: 0,
      }),
    ).toThrow(
      expect.objectContaining({ errorCode: "PropertyConstraintViolation" }),
    );
  });

  it("should reject an undefined connectorId value", () => {
    expect(() =>
      validateStartTransactionRequest({
        ...validPayload,
        connectorId: undefined,
      }),
    ).toThrow(expect.objectContaining({ errorCode: "FormationViolation" }));
  });

  it("should reject a negative connectorId value", () => {
    expect(() =>
      validateStartTransactionRequest({
        ...validPayload,
        connectorId: -1,
      }),
    ).toThrow(
      expect.objectContaining({ errorCode: "PropertyConstraintViolation" }),
    );
  });

  it("should reject an invalid idTag", () => {
    expect(() =>
      validateStartTransactionRequest({
        ...validPayload,
        idTag: 12345,
      }),
    ).toThrow("idTag must be a string");
  });

  it("should reject an invalid meterStart", () => {
    expect(() =>
      validateStartTransactionRequest({
        ...validPayload,
        meterStart: -100,
      }),
    ).toThrow("Invalid meterStart");
  });

  it("should reject an invalid timestamp", () => {
    expect(() =>
      validateStartTransactionRequest({
        ...validPayload,
        timestamp: "not-a-date",
      }),
    ).toThrow("Invalid timestamp");
  });
});
