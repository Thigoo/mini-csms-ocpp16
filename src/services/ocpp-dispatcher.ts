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
  const action = ocppCall.action;
  switch (action) {
    case "BootNotification":
      return handleBootNotification(action);
    case "Heartbeat":
      return handleHeartbeat(action);
    default:
      throw new Error("Unsupported OCPP action");
  }
};
