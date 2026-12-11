import { OcppCall, StatusNotificationResponse } from "../types/ocpp.js";

export const handleStatusNotification = (
  message: OcppCall,
): StatusNotificationResponse => {
  if (message.action !== "StatusNotification") {
    throw new Error("Invalid action for StatusNotification handler");
  }

  return {};
};
