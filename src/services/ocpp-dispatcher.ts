import { handleBootNotification } from "../handlers/boot-notification.handler.js";
import { handleHeartbeat } from "../handlers/heartbeat.handler.js";
import { handleStatusNotification } from "../handlers/status-notification.handle.js";
import type {
  BootNotificationResponse,
  HeartbeatResponse,
  OcppCall,
  StatusNotificationResponse,
} from "../types/ocpp.js";

export const dispatchOcppMessage = (
  ocppCall: OcppCall,
):
  | BootNotificationResponse
  | HeartbeatResponse
  | StatusNotificationResponse => {
  switch (ocppCall.action) {
    case "BootNotification":
      return handleBootNotification(ocppCall);
    case "Heartbeat":
      return handleHeartbeat(ocppCall);
    case "StatusNotification":
      return handleStatusNotification(ocppCall);
    default:
      throw new Error("Unsupported OCPP action");
  }
};
