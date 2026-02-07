type Json = Record<string, unknown>;
type MessageHandler = (data: Json) => void;

let ws: WebSocket | null = null;
const handlers = new Set<MessageHandler>();

let reqId = 0;
function makeId(): string {
  reqId += 1;
  return `${Date.now()}-${reqId}`;
}

export function connectWs(url: string): void {
  if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) return;

  ws = new WebSocket(url);

  ws.addEventListener("message", (e) => {
    console.log("📩 RAW WS:", e.data);
  });

  ws.addEventListener("open", () => console.log("✅ WS OPEN"));
  ws.addEventListener("message", (e) => {
    try {
      const data = JSON.parse(String(e.data)) as Json;
      handlers.forEach((h) => h(data));
    } catch {
    }
  });
  ws.addEventListener("close", () => console.log("🔌 WS CLOSED"));
  ws.addEventListener("error", () => console.log("❌ WS ERROR"));
}

export function sendWs(type: string, payload: Json): string {
  if (!ws || ws.readyState !== WebSocket.OPEN) throw new Error("WS is not connected");

  const id = makeId();
  ws.send(JSON.stringify({ id, type, payload }));
  return id;
}

export function onWsMessage(handler: MessageHandler): () => void {
  handlers.add(handler);
  return () => handlers.delete(handler);
}