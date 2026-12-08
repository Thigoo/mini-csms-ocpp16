import { createServer } from "node:http";
import { WebSocketServer } from "ws";
import { parseOcppMessage } from "./services/ocpp-parser.js";
import { dispatchOcppMessage } from "./services/ocpp-dispatcher.js";
import { buildOcppCallResult } from "./services/ocpp-response-builder.js";

const PORT = 3000;

const server = createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Mini CSMS - HTTP Server");
});

const ws = new WebSocketServer({ server });

ws.on("connection", (ws, req) => {
  console.log(`Station connected: ${req.url}`);
  ws.on("message", (data, isBinary) => {
    if (isBinary) {
      console.error(
        "Received binary WebSocket frame. OCPP 1.6 requires text frames.",
      );
      return;
    }
    try {
      const rawMessage = data.toString();
      const parsedMessage = parseOcppMessage(rawMessage);
      const response = dispatchOcppMessage(parsedMessage);
      const callResult = buildOcppCallResult(parsedMessage.messageId, response);
      ws.send(callResult);
    } catch (e) {
      console.error(e);
      ws.close();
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
