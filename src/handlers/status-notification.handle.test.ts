import { describe, it, expect } from "vitest";
import { OcppCall } from "../types/ocpp.js";
import { handleStatusNotification } from "./status-notification.handle.js";

describe("handleStatusNotification", () => {
  it("should return an empty object for a valid StatusNotification", () => {
    const message: OcppCall = {
      messageType: 2,
      messageId: "msg-003",
      action: "StatusNotification",
      payload: {
        connectorId: 1,
        errorCode: "NoError",
        status: "Available",
      },
    };

    const response = handleStatusNotification(message);

    expect(response).toEqual({});
  });

  it("should throw an error when the action is incorrect", () => {
    const message: OcppCall = {
      messageType: 2,
      messageId: "msg-004",
      action: "Heartbeat",
      payload: {},
    };

    expect(() => handleStatusNotification(message)).toThrow(
      "Invalid action for StatusNotification handler",
    );
  });
});
