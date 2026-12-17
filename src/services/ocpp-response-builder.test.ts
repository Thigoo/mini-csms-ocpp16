import { describe, it, expect } from "vitest";
import {
  buildOcppCallError,
  buildOcppCallResult,
} from "./ocpp-response-builder.js";
import { OcppError } from "../errors/ocpp.error.js";

describe("OCPP Response Builder", () => {
  it("should build a valid OCPP CALLRESULT message", () => {
    const messageId = "msg-001";
    const payload = {
      currentTime: "2026-12-08T15:00:00Z",
      interval: 300,
      status: "Accepted",
    };

    const result = buildOcppCallResult(messageId, payload);

    expect(JSON.parse(result)).toEqual([3, messageId, payload]);
  });

  it("should build a CALLRESULT with an empty payload", () => {
    const messageId = "msg-002";
    const payload = {};

    const result = buildOcppCallResult(messageId, payload);

    expect(JSON.parse(result)).toEqual([3, messageId, {}]);
  });

  it("should preserve all payload properties", () => {
    const messageId = "msg-003";
    const payload = {
      status: "Accepted",
      interval: 300,
      currentTime: "2026-12-08T15:00:00Z",
      additionalInfo: {
        source: "Mini CSMS",
      },
    };

    const result = buildOcppCallResult(messageId, payload);
    const parsedResult = JSON.parse(result);

    expect(parsedResult[2]).toEqual(payload);
  });
});

describe("buildOcppCallError", () => {
  it("should build a valid OCPP CALLERROR message", () => {
    const error = new OcppError("TypeConstraintViolation", "Invalid idTag", {
      field: "idTag",
      received: 12345,
    });

    const response = buildOcppCallError("message-001", error);

    expect(JSON.parse(response)).toEqual([
      4,
      "message-001",
      "TypeConstraintViolation",
      "Invalid idTag",
      {
        field: "idTag",
        received: 12345,
      },
    ]);
  });

  it("should preserve the original message ID", () => {
    const error = new OcppError("FormationViolation", "Invalid payload");

    const response = JSON.parse(
      buildOcppCallError("original-message-id", error),
    );

    expect(response[1]).toBe("original-message-id");
  });

  it("should use empty details when no details are provided", () => {
    const error = new OcppError("FormationViolation", "Invalid payload");

    const response = JSON.parse(buildOcppCallError("message-002", error));

    expect(response[4]).toEqual({});
  });
});
