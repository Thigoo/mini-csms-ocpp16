import { authorizeTag } from "../services/authorization.service.js";
import { createTransaction } from "../services/transaction.service.js";
import {
  OcppCall,
  StartTransactionRequest,
  StartTransactionResponse,
} from "../types/ocpp.js";
import { validateStartTransactionRequest } from "../utils/validation.js";

export const handleStartTransaction = (
  message: OcppCall,
): StartTransactionResponse => {
  if (message.action !== "StartTransaction") {
    throw new Error("Invalid action for StartTransaction handler");
  }

  const request: StartTransactionRequest = validateStartTransactionRequest(
    message.payload,
  );

  const tagStatus = authorizeTag(request.idTag);

  if (tagStatus !== "Accepted") {
    return {
      transactionId: -1,
      idTagInfo: {
        status: tagStatus,
      },
    };
  }

  const transaction = createTransaction(request);

  return {
    transactionId: transaction.transactionId,
    idTagInfo: {
      status: tagStatus,
    },
  };
};

handleStartTransaction({
  messageType: 2,
  messageId: "msg-007",
  action: "StartTransaction",
  payload: {
    connectorId: 1,
    idTag: "RFID-123456",
    meterStart: 12500,
    timestamp: "2026-12-14T15:00:00.000Z",
  },
});
