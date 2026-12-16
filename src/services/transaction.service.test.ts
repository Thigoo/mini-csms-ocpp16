import { describe, expect, it } from "vitest";
import { createTransaction, getTransaction } from "./transaction.service.js";

describe("createTransaction", () => {
  it("Should receive transaction ID 1", () => {
    const request = {
      connectorId: 1,
      idTag: "RFID-123456",
      meterStart: 20,
      timestamp: new Date().toISOString(),
    };
    const transaction = createTransaction(request);

    expect(transaction.transactionId).toBe(1);
  });
  it("Should receive transaction ID 2", () => {
    const nextRequest = {
      connectorId: 1,
      idTag: "RFID-123456",
      meterStart: 20,
      timestamp: new Date().toISOString(),
    };
    const transaction = createTransaction(nextRequest);

    expect(transaction.transactionId).toBe(2);
  });
});

describe("getTransaction", () => {
  it("Should retrieve an existing transaction", () => {
    const transactionId = 1;
    const transaction = getTransaction(transactionId);
    expect(transaction?.transactionId).toEqual(transactionId);
  });

  it("Should return undefined when transaction does not exist", () => {
    const transaction = getTransaction(999);

    expect(transaction).toBeUndefined();
  });

  it("Should return undefined for an invalid transaction ID", () => {
    const transaction = getTransaction(-1);

    expect(transaction).toBeUndefined();
  });
});
