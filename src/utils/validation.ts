import { StartTransactionRequest } from "../types/ocpp.js";

export const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null && !Array.isArray(value);
};

export const isValidIdTag = (value: unknown): value is string => {
  return (
    typeof value === "string" &&
    value.length > 0 &&
    value.length <= 20 &&
    value.trim().length > 0
  );
};

export const validateStartTransactionRequest = (
  payload: Record<string, unknown>,
): StartTransactionRequest => {
  const { connectorId, idTag, meterStart, timestamp } = payload;

  if (
    typeof connectorId !== "number" ||
    !Number.isInteger(connectorId) ||
    connectorId <= 0
  ) {
    throw new Error("Invalid connectorId");
  }

  if (!isValidIdTag(idTag)) {
    throw new Error("Invalid idTag");
  }

  if (
    typeof meterStart !== "number" ||
    !Number.isInteger(meterStart) ||
    meterStart < 0
  ) {
    throw new Error("Invalid meterStart");
  }

  const dateTimePattern =
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;

  if (
    typeof timestamp !== "string" ||
    !dateTimePattern.test(timestamp) ||
    Number.isNaN(Date.parse(timestamp))
  ) {
    throw new Error("Invalid timestamp");
  }

  return {
    connectorId,
    idTag,
    meterStart,
    timestamp,
  };
};
