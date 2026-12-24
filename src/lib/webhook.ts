import { REQUEST_TIMEOUT_MS } from "../config/integrations";

/**
 * Sends form data to an n8n webhook and reports honestly what happened.
 * Both website forms use this one function.
 */
export type SubmitResult =
  | { ok: true }
  | {
      ok: false;
      reason: "not-configured" | "timeout" | "unreachable" | "not-found" | "rejected" | "server-error";
      /** Technical explanation for the site owner. Shown only while developing. */
      ownerHint: string;
    };

export function isWebhookConfigured(url: string): boolean {
  if (!url || url.startsWith("PASTE_")) return false;
  try {
    return ["https:", "http:"].includes(new URL(url).protocol);
  } catch {
    return false;
  }
}

export async function sendToWebhook(
  url: string,
  payload: Record<string, unknown>,
): Promise<SubmitResult> {
  if (!isWebhookConfigured(url)) {
    return {
      ok: false,
      reason: "not-configured",
      ownerHint:
        "No webhook URL yet. Paste your n8n production webhook URL in src/config/integrations.ts.",
    };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (response.ok) {
      // A workflow can answer with { "success": false } to refuse a submission.
      const body: unknown = await response.json().catch(() => null);
      if (body && typeof body === "object" && "success" in body && body.success === false) {
        return {
          ok: false,
          reason: "rejected",
          ownerHint: 'The workflow answered with "success": false. Check its Executions tab in n8n.',
        };
      }
      return { ok: true };
    }

    if (response.status === 404) {
      return {
        ok: false,
        reason: "not-found",
        ownerHint: url.includes("/webhook-test/")
          ? "n8n answered 404. This is a Test URL, which only works while you are listening in the editor. Use the Production URL (/webhook/)."
          : "n8n answered 404. Check that the workflow is published, the path is right and the HTTP Method is POST.",
      };
    }

    return {
      ok: false,
      reason: response.status >= 500 ? "server-error" : "rejected",
      ownerHint: `n8n answered with status ${response.status}. Open the workflow's Executions tab to see which node failed.`,
    };
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return {
        ok: false,
        reason: "timeout",
        ownerHint: `n8n did not answer within ${REQUEST_TIMEOUT_MS / 1000} seconds. Place slow steps, such as AI, after the "Respond to Webhook" node.`,
      };
    }
    // Browsers deliberately give no detail here: an unpublished workflow, a CORS
    // block, a wrong address and a lost connection all look exactly the same.
    const checks = [
      url.includes("/webhook-test/")
        ? "you are using the Test URL, so switch to the Production URL (/webhook/)"
        : "the workflow is published in n8n",
      `the Webhook node option "Allowed Origins (CORS)" includes ${window.location.origin}`,
      "the webhook URL is typed correctly and n8n is running",
    ];
    if (window.location.protocol === "https:" && url.startsWith("http:"))
      checks.unshift("the webhook URL starts with https://, because a secure website cannot call http://");
    return {
      ok: false,
      reason: "unreachable",
      ownerHint: `The browser could not reach n8n. Check that ${checks.map((text, i) => `(${i + 1}) ${text}`).join(", ")}.`,
    };
  } finally {
    clearTimeout(timer);
  }
}

/** Lets n8n recognise a repeated attempt of the same submission. */
export function createSubmissionId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
