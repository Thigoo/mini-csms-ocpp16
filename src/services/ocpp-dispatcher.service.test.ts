import { OcppCall } from "../types/ocpp.js";
import { describe, expect, it } from "vitest";
import { dispatchOcppMessage } from "./ocpp-dispatcher.js";

describe("dispatchOcppMessage", () => {
  it("should dispatch Authorize messages", () => {
    const message: OcppCall = {
      messageType: 2,
      messageId: "msg-005",
      action: "Authorize",
      payload: { idTag: "RFID-123456" },
    };

    expect(dispatchOcppMessage(message)).toEqual({
      idTagInfo: { status: "Accepted" },
    });
  });

  it("should return Invalid for an unknown RFID through the dispatcher", () => {
    const message: OcppCall = {
      messageType: 2,
      messageId: "msg-006",
      action: "Authorize",
      payload: { idTag: "RFID-999999" },
    };

    expect(dispatchOcppMessage(message)).toEqual({
      idTagInfo: { status: "Invalid" },
    });
  });
});
