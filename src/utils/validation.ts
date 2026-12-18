import { OcppError } from "../errors/ocpp.error.js";
import { StartTransactionRequest } from "../types/ocpp.js";

export const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null && !Array.isArray(value);
};

export const validateIdTag = (value: unknown): string => {
  if (value === undefined || value === null) {
    throw new OcppError(
      "FormationViolation",
      "Missing required property: idTag",
      { field: "idTag" },
    );
  }

  if (typeof value !== "string") {
    throw new OcppError("TypeConstraintViolation", "idTag must be a string", {
      field: "idTag",
      received: value,
    });
  }

  if (value.length === 0 || value.length > 20 || value.trim().length === 0) {
    throw new OcppError(
      "PropertyConstraintViolation",
      "idTag must contain between 1 and 20 non-whitespace characters",
      { field: "idTag", received: value },
    );
  }

  return value;
};

export const validateStartTransactionRequest = (
  payload: Record<string, unknown>,
): StartTransactionRequest => {
  const { connectorId, idTag, meterStart, timestamp } = payload;

  if (connectorId === undefined) {
    throw new OcppError("FormationViolation", "connectorId field is missing", {
      field: "connectorId",
    });
  }

  if (typeof connectorId !== "number" || !Number.isInteger(connectorId)) {
    throw new OcppError(
      "TypeConstraintViolation",
      "connectorID must be an integer number",
      { field: "connectorId", receivedValue: connectorId },
    );
  }

  if (connectorId <= 0) {
    throw new OcppError(
      "PropertyConstraintViolation",
      "connectorId must be greatter than zero",
      { field: "connectorId", receivedValue: connectorId },
    );
  }

  const validatedIdTag = validateIdTag(idTag);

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
    idTag: validatedIdTag,
    meterStart,
    timestamp,
  };
};
