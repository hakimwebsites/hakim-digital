// A stand-in for n8n, so you can test the website form before n8n is ready.
//
//   1. Run:    npm run mock:n8n
//   2. Paste:  http://localhost:8787/webhook/project-inquiry
//      into N8N_WEBHOOK_URL in src/config/integrations.ts
//   3. Submit the form. The data appears in this terminal.
//
// Add one of these to the end of the URL to see how the website reacts:
//   ?case=error     n8n answers "500 workflow failed"
//   ?case=missing   the workflow is not published
//   ?case=refused   the workflow answers { "success": false }
//   ?case=cors      n8n does not allow your website's address
//   ?case=slow      n8n takes 25 seconds, longer than the website waits
//
// Remember to put your real n8n URL back before you publish the website.
import { createServer } from "node:http";

const PORT = Number(process.env.PORT) || 8787;

createServer(async (request, response) => {
  const mode = new URL(request.url, "http://localhost").searchParams.get("case");

  // Real n8n answers an unpublished webhook without any CORS headers, so the
  // browser cannot tell the two cases apart.
  if (mode === "missing") return response.writeHead(500).end("The requested webhook is not registered.");
  if (mode !== "cors") {
    response.setHeader("Access-Control-Allow-Origin", request.headers.origin ?? "*");
    response.setHeader("Access-Control-Allow-Headers", "content-type, accept");
    response.setHeader("Access-Control-Allow-Methods", "OPTIONS, POST");
  }
  if (request.method === "OPTIONS") return response.writeHead(204).end();

  const reply = (status, body) =>
    response.writeHead(status, { "Content-Type": "application/json" }).end(JSON.stringify(body));

  if (request.method !== "POST") return reply(404, { message: "Send a POST request." });

  let raw = "";
  for await (const chunk of request) raw += chunk;
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return reply(400, { message: "The body was not valid JSON." });
  }

  console.log(`\n${new Date().toLocaleTimeString()}  received${mode ? `  (case=${mode})` : ""}`);
  console.log(data);

  await new Promise((done) => setTimeout(done, mode === "slow" ? 25_000 : 900));

  if (mode === "error") return reply(500, { message: "Error in workflow" });
  if (mode === "refused") return reply(200, { success: false });
  return reply(200, { success: true });
}).listen(PORT, () => {
  console.log(`Practice n8n is listening. Use this URL in src/config/integrations.ts:\n`);
  console.log(`  http://localhost:${PORT}/webhook/project-inquiry\n`);
});
