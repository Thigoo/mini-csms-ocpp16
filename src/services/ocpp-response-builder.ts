import { OcppCallResult } from "../types/ocpp.js";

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
