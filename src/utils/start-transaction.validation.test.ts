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

  it("should reject an invalid connectorId", () => {
    expect(() =>
      validateStartTransactionRequest({
        ...validPayload,
        connectorId: "1",
      }),
    ).toThrow("Invalid connectorId");
  });

  it("should reject an invalid idTag", () => {
    expect(() =>
      validateStartTransactionRequest({
        ...validPayload,
        idTag: 12345,
      }),
    ).toThrow("Invalid idTag");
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
