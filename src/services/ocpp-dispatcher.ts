import { handleBootNotification } from "../handlers/boot-notification.handler.js";
import type { BootNotificationResponse, OcppCall } from "../types/ocpp.js";

export const dispatchOcppMessage = (
  ocppCall: OcppCall,
): BootNotificationResponse => {
  switch (ocppCall.action) {
    case "BootNotification":
      return handleBootNotification(ocppCall);
    default:
      throw new Error("Unsupported OCPP action");
  }
};
