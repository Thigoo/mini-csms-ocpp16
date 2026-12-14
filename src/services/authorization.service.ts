import { AuthorizationStatus } from "../types/ocpp.js";

const authorizedTags = ["RFID-123456", "RFID-789012"];

export const authorizeTag = (idTag: string): AuthorizationStatus => {
  const exists = authorizedTags.includes(idTag);
  if (exists) {
    return "Accepted";
  }
  return "Invalid";
};

authorizeTag("RFID-12345");
