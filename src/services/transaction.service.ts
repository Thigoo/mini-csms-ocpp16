import { StartTransactionRequest, Transaction } from "../types/ocpp.js";

const transactions = new Map<number, Transaction>();
let nextTransactionId = 1;

export const createTransaction = (
  request: StartTransactionRequest,
): Transaction => {
  const transactionId = nextTransactionId;
  if (!Number.isSafeInteger(nextTransactionId) || nextTransactionId <= 0) {
    throw new Error("Invalid transaction ID");
  }

  if (transactions.has(nextTransactionId)) {
    throw new Error("Transaction ID already exists");
  }

  const transaction: Transaction = {
    transactionId,
    connectorId: request.connectorId,
    idTag: request.idTag,
    meterStart: request.meterStart,
    timestamp: request.timestamp,
  };

  transactions.set(transaction.transactionId, transaction);
  nextTransactionId++;

  return transaction;
};

export const getTransaction = (
  transactionId: number,
): Transaction | undefined => {
  if (!Number.isSafeInteger(transactionId) || transactionId <= 0) {
    return undefined;
  }
  const transaction = transactions.get(transactionId);
  return transaction;
};
