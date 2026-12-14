import { describe, it, expect } from "vitest";
import { handleAuthorize } from "./authorize.handler.js";
import { OcppCall } from "../types/ocpp.js";

describe("handleAuthorize", () => {
  const createMessage = (payload: Record<string, unknown>): OcppCall => ({
    messageType: 2,
    messageId: "msg-005",
    action: "Authorize",
    payload,
  });

  it("should return Accepted for an authorized RFID", () => {
    const message = createMessage({ idTag: "RFID-123456" });

    expect(handleAuthorize(message)).toEqual({
      idTagInfo: { status: "Accepted" },
    });
  });

  it("should return Invalid for an unknown RFID", () => {
    const message = createMessage({ idTag: "RFID-999999" });

    expect(handleAuthorize(message)).toEqual({
      idTagInfo: { status: "Invalid" },
    });
  });

  it("should throw an error when idTag is missing", () => {
    const message = createMessage({});

    expect(() => handleAuthorize(message)).toThrow(
      "idTag does not exist or has an unsupported format",
    );
  });

  it("should throw an error when idTag is not a string", () => {
    const message = createMessage({ idTag: 123456 });

    expect(() => handleAuthorize(message)).toThrow(
      "idTag does not exist or has an unsupported format",
    );
  });

  it("should throw an error when the action is incorrect", () => {
    const message: OcppCall = {
      messageType: 2,
      messageId: "msg-006",
      action: "Heartbeat",
      payload: {},
    };

    expect(() => handleAuthorize(message)).toThrow(
      "Invalid action for Authorize handler",
    );
  });
});
