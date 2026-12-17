import { OcppError } from "../errors/ocpp.error.js";
import { OcppCallError, OcppCallResult } from "../types/ocpp.js";

export const buildOcppCallResult = (
  messageId: string,
  payload: object,
): string => {
  const response: OcppCallResult = {
    messageType: 3,
    messageId,
    payload,
  };
  const responseArray = [
    response.messageType,
    response.messageId,
    response.payload,
  ];

  const callResult = JSON.stringify(responseArray);

  return callResult;
};

export const buildOcppCallError = (
  messageId: string,
  error: OcppError,
): string => {
  const response: OcppCallError = {
    messageType: 4,
    messageId,
    errorCode: error.errorCode,
    errorDescription: error.message,
    errorDetails: error.details,
  };

  const callError = JSON.stringify([
    response.messageType,
    response.messageId,
    response.errorCode,
    response.errorDescription,
    response.errorDetails,
  ]);

  return callError;
};
