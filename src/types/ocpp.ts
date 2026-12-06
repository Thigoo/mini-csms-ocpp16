export interface OCPP {
  messageType: number;
  messageId: string;
  action: string;
  payload: Record<string, unknown>;
}
