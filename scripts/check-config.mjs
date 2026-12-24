// Run `npm run check` before you publish. Lists what still needs your details.
import { readFile } from "node:fs/promises";

const source = await readFile("src/config/integrations.ts", "utf8");
const lines = source.split("\n");

function setting(name) {
  const index = lines.findIndex((line) => line.startsWith(`export const ${name}`));
  return { line: index + 1, value: lines[index]?.match(/"(.*)"/)?.[1] ?? "" };
}

let problems = 0;
const report = (ok, name, line, message) => {
  if (!ok) problems += 1;
  console.log(`${ok ? "  OK   " : "  TODO "} ${name}  (src/config/integrations.ts, line ${line})\n         ${message}`);
};

function checkWebhook(name) {
  const { line, value } = setting(name);
  if (!value || value.startsWith("PASTE_")) return report(false, name, line, "Paste your n8n production webhook URL.");
  if (value.includes("/webhook-test/"))
    return report(false, name, line, "This is the Test URL. Use the Production URL, which contains /webhook/.");
  if (!value.startsWith("https://"))
    return report(false, name, line, "The live website needs an address that starts with https://.");
  report(true, name, line, value);
}

console.log("\nHakim Digital: setup check\n");
checkWebhook("N8N_WEBHOOK_URL");
if (/NEWSLETTER_ENABLED: boolean = true/.test(source)) checkWebhook("N8N_NEWSLETTER_WEBHOOK_URL");

const whatsapp = setting("WHATSAPP_NUMBER");
report(
  /^[1-9]\d{7,14}$/.test(whatsapp.value.replace(/[\s+()-]/g, "")),
  "WHATSAPP_NUMBER",
  whatsapp.line,
  /^\d/.test(whatsapp.value.replace("+", "")) ? whatsapp.value : "Add your number: country code first, digits only.",
);

console.log(problems ? `\n${problems} item(s) left before you go live.\n` : "\nEverything is connected.\n");
