import { describe, it, expect } from "vitest";
import { buildOcppCallResult } from "./ocpp-response-builder.js";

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
