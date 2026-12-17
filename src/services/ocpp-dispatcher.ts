import { OcppError } from "../errors/ocpp.error.js";
import { handleAuthorize } from "../handlers/authorize.handler.js";
import { handleBootNotification } from "../handlers/boot-notification.handler.js";
import { handleHeartbeat } from "../handlers/heartbeat.handler.js";
import { handleStartTransaction } from "../handlers/start-transaction.handler.js";
import { handleStatusNotification } from "../handlers/status-notification.handle.js";
import type {
  AuthorizeResponse,
  BootNotificationResponse,
  HeartbeatResponse,
  OcppCall,
  StartTransactionResponse,
  StatusNotificationResponse,
} from "../types/ocpp.js";

export const dispatchOcppMessage = (
  ocppCall: OcppCall,
):
  | BootNotificationResponse
  | HeartbeatResponse
  | StatusNotificationResponse
  | AuthorizeResponse
  | StartTransactionResponse => {
  switch (ocppCall.action) {
    case "BootNotification":
      return handleBootNotification(ocppCall);
    case "Heartbeat":
      return handleHeartbeat(ocppCall);
    case "StatusNotification":
      return handleStatusNotification(ocppCall);
    case "Authorize":
      return handleAuthorize(ocppCall);
    case "StartTransaction":
      return handleStartTransaction(ocppCall);
    default:
      throw new OcppError(
        "NotSupported",
        `Unsuported OCPP action: ${ocppCall.action}`,
      );
  }
};
