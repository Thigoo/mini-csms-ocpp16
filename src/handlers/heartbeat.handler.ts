import { HeartbeatResponse, OcppCall } from "../types/ocpp.js";

export const handleHeartbeat = (message: OcppCall): HeartbeatResponse => {
  if (message.action !== "Heartbeat") {
    throw new Error("Invalid action for Heartbeat handler");
  }
  const currentTime = new Date().toISOString();
  return { currentTime };
};
