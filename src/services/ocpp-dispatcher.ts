import { handleBootNotification } from "../handlers/boot-notification.handler.js";
import { handleHeartbeat } from "../handlers/heartbeat.handler.js";
import type {
  BootNotificationResponse,
  HeartbeatResponse,
  OcppCall,
} from "../types/ocpp.js";

export const dispatchOcppMessage = (
  ocppCall: OcppCall,
): BootNotificationResponse | HeartbeatResponse => {
  switch (ocppCall.action) {
    case "BootNotification":
      return handleBootNotification(ocppCall);
    case "Heartbeat":
      return handleHeartbeat(ocppCall);
    default:
      throw new Error("Unsupported OCPP action");
  }
};
