import type { BootNotificationResponse, OcppCall } from "../types/ocpp.js";

export const handleBootNotification = (
  message: OcppCall,
): BootNotificationResponse => {
  if (message.action !== "BootNotification") {
    throw new Error("Invalid action for BootNotification handler");
  }
  const currentTime = new Date().toISOString();
  const interval = 300;
  const status = "Accepted";
  return {
    currentTime,
    interval,
    status,
  };
};
