import { HeartbeatResponse, OcppCall } from "../types/ocpp.js";

export const handleHeartbeat = (action: string): HeartbeatResponse => {
  if (action !== "Heartbeat") {
    throw new Error("Invalid action for Heartbeat handler");
  }
  const currentTime = new Date().toISOString();
  return { currentTime };
};
