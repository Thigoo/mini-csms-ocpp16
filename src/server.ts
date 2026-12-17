import { createServer } from "node:http";
import { WebSocketServer, WebSocket } from "ws";
import { parseOcppMessage } from "./services/ocpp-parser.js";
import { dispatchOcppMessage } from "./services/ocpp-dispatcher.js";
import {
  buildOcppCallError,
  buildOcppCallResult,
} from "./services/ocpp-response-builder.js";
import type { IncomingMessage } from "node:http";
import { OcppCall } from "./types/ocpp.js";
import { OcppError } from "./errors/ocpp.error.js";

const PORT = 3000;

const server = createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Mini CSMS - HTTP Server");
});

const handleProtocols = (protocols: Set<string>) => {
  if (protocols.has("ocpp1.6")) return "ocpp1.6";
  return false;
};

const ws = new WebSocketServer({ server, handleProtocols: handleProtocols });

ws.on("connection", (ws: WebSocket, req: IncomingMessage) => {
  if (ws.protocol !== "ocpp1.6") {
    console.error("Unsupported WebSocket subprotocol");
    ws.close();
    return;
  }
  console.log(`Station connected: ${req.url}`);
  ws.on("message", (data, isBinary) => {
    if (isBinary) {
      console.error(
        "Received binary WebSocket frame. OCPP 1.6 requires text frames.",
      );
      return;
    }

    let parsedMessage: OcppCall;

    try {
      const rawMessage = data.toString();
      parsedMessage = parseOcppMessage(rawMessage);
    } catch (error) {
      console.error("Failed to parse OCPP message:", error);
      ws.close();
      return;
    }

    try {
      const response = dispatchOcppMessage(parsedMessage);
      const callResult = buildOcppCallResult(parsedMessage.messageId, response);

      ws.send(callResult);
    } catch (error) {
      console.error("Failed to process OCPP message:", error);

      const ocppError =
        error instanceof OcppError
          ? error
          : new OcppError("InternalError", "An internal error occurred.");

      const callError = buildOcppCallError(parsedMessage.messageId, ocppError);

      ws.send(callError);
    }
  });
  ws.on("close", () => {
    console.log("Station disconnected");
  });
  ws.on("error", console.error);
});

server.listen(PORT, () => {
  console.log(`Mini CSMS running on port ${PORT}`);
});
