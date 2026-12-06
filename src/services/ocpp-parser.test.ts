import { describe, it, expect } from "vitest";
import { parseOcppMessage } from "./ocpp-parser.js";

describe("parseOcppMessage", () => {
  it("should parse a valid CALL message", () => {
    const rawMessage =
      '[2, "msg-001", "BootNotification", {"chargePointVendor":"Example"}]';

    const result = parseOcppMessage(rawMessage);

    expect(result).toEqual({
      messageType: 2,
      messageId: "msg-001",
      action: "BootNotification",
      payload: {
        chargePointVendor: "Example",
      },
    });
  });

  it("should throw an error when JSON is invalid", () => {
    expect(() => parseOcppMessage("invalid json")).toThrow(
      "Invalid JSON message",
    );
  });

  it("should throw an error when message is not an array", () => {
    expect(() => parseOcppMessage('{"name":"Example"}')).toThrow(
      "Invalid OCPP message format",
    );
  });

  it("should throw an error when message length is invalid", () => {
    expect(() =>
      parseOcppMessage('[2, "msg-001", "BootNotification"]'),
    ).toThrow("Invalid OCPP message length");
  });

  it("should throw an error when message type is not CALL", () => {
    expect(() =>
      parseOcppMessage(
        '[3, "msg-001", "BootNotification", {"status":"Accepted"}]',
      ),
    ).toThrow("It's not a CALL OCPP message");
  });

  it("should throw an error when messageId is invalid", () => {
    expect(() => parseOcppMessage('[2, 123, "BootNotification", {}]')).toThrow(
      "Invalid OCPP messageId format",
    );
  });

  it("should throw an error when action is invalid", () => {
    expect(() => parseOcppMessage('[2, "msg-001", 123, {}]')).toThrow(
      "Invalid OCPP action format",
    );
  });

  it("should throw an error when payload is not an object", () => {
    expect(() =>
      parseOcppMessage('[2, "msg-001", "BootNotification", "invalid"]'),
    ).toThrow("Invalid OCPP payload format");
  });

  it("should throw an error when payload is an array", () => {
    expect(() =>
      parseOcppMessage('[2, "msg-001", "BootNotification", []]'),
    ).toThrow("Invalid OCPP payload format");
  });

  it("should throw an error when payload is null", () => {
    expect(() =>
      parseOcppMessage('[2, "msg-001", "BootNotification", null]'),
    ).toThrow("Invalid OCPP payload format");
  });
});
