import type { OcppCall } from "../types/ocpp.js";
import { isRecord } from "../utils/validation.js";

export const parseOcppMessage = (rawMessage: string): OcppCall => {
  let parsedMessage: unknown;

  try {
    parsedMessage = JSON.parse(rawMessage);
  } catch (e) {
    console.error("Failed to parse OCPP message", e);
    throw new Error("Invalid JSON message");
  }

  if (!Array.isArray(parsedMessage)) {
    throw new Error("Invalid OCPP message format");
  }

  const messageArray: unknown[] = parsedMessage;

  if (messageArray.length !== 4) {
    throw new Error("Invalid OCPP message length");
  }

  const [messageType, messageId, action, payload] = messageArray;

  if (messageType !== 2) {
    throw new Error("It's not a CALL OCPP message");
  }

  if (typeof messageId !== "string") {
    throw new Error("Invalid OCPP messageId format");
  }

  if (typeof action !== "string") {
    throw new Error("Invalid OCPP action format");
  }

  if (!isRecord(payload)) {
    throw new Error("Invalid OCPP payload format");
  }

  const message: OcppCall = {
    messageType: 2,
    messageId,
    action,
    payload,
  };

  return message;
};
