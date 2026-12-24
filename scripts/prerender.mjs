// Runs at the end of `npm run build`. Writes the finished page into
// dist/index.html so search engines and slow phones get real content at once.
import { readFile, rm, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const serverBuild = resolve("node_modules/.prerender/entry-server.js");
const { render } = await import(pathToFileURL(serverBuild).href);

const template = await readFile("dist/index.html", "utf8");
if (!template.includes("<!--app-->")) throw new Error("index.html is missing the <!--app--> marker");

await writeFile("dist/index.html", template.replace("<!--app-->", () => render()));
await rm("node_modules/.prerender", { recursive: true, force: true });
console.log("Prerendered dist/index.html");
