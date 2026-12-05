import { createServer } from "node:http";
import { WebSocketServer } from "ws";

const PORT = 3000;

const server = createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Mini CSMS - HTTP Server");
});

const ws = new WebSocketServer({ server });

ws.on("connection", (ws, req) => {
  console.log(`Station connected: ${req.url}`);
  ws.on("close", () => {
    console.log("Station disconnected");
  });
  ws.on("error", console.error);
});

server.listen(PORT, () => {
  console.log(`Mini CSMS running on port ${PORT}`);
});
