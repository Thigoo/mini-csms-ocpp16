import { OcppErrorCode } from "../errors/ocpp.error.js";

export interface OcppCall {
  messageType: 2;
  messageId: string;
  action: string;
  payload: Record<string, unknown>;
}

export interface OcppCallResult {
  messageType: 3;
  messageId: string;
  payload: object;
}

export interface OcppCallError {
  messageType: 4;
  messageId: string;
  errorCode: OcppErrorCode;
  errorDescription: string;
  errorDetails: Record<string, unknown>;
}

export interface BootNotificationResponse {
  currentTime: string;
  interval: number;
  status: "Accepted" | "Pending" | "Rejected";
}

export interface HeartbeatResponse {
  currentTime: string;
}

export interface StatusNotificationRequest {
  connectorId: number;
  errorCode: string;
  status: string;
  timestamp: Date;
}

export type StatusNotificationResponse = Record<string, never>;

export interface AuthorizeRequest {
  idTag: string;
}

export type AuthorizationStatus =
  | "Accepted"
  | "Blocked"
  | "Expired"
  | "Invalid"
  | "ConcurrentTx";

export interface AuthorizeResponse {
  idTagInfo: {
    status: AuthorizationStatus;
  };
}

export interface StartTransactionRequest {
  connectorId: number;
  idTag: string;
  meterStart: number;
  timestamp: string;
}

export interface Transaction {
  transactionId: number;
  connectorId: number;
  idTag: string;
  meterStart: number;
  timestamp: string;
}

export interface StartTransactionResponse {
  transactionId: number;
  idTagInfo: {
    status: AuthorizationStatus;
  };
}
