import type { BootNotificationResponse, OcppCall } from "../types/ocpp.js";

export const handleBootNotification = (
  action: string,
): BootNotificationResponse => {
  if (action !== "BootNotification") {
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
