import { LoaderCircle } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { N8N_NEWSLETTER_WEBHOOK_URL } from "../../config/integrations";
import { isValidEmail } from "../../lib/inquiry-form";
import { sendToWebhook } from "../../lib/webhook";
import { Button } from "../Button";
import { controlStyle } from "./Field";

type Status = { kind: "idle" | "sending" | "sent" | "error"; message?: string; hint?: string };

/** Second form, using the same sendToWebhook() helper with its own URL. */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const sending = useRef(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (sending.current) return;
    if (!isValidEmail(email)) {
      setStatus({ kind: "error", message: "Enter a valid email address, like name@company.com." });
      document.getElementById("newsletter-email")?.focus();
      return;
    }

    sending.current = true;
    setStatus({ kind: "sending" });
    const outcome = await sendToWebhook(N8N_NEWSLETTER_WEBHOOK_URL, {
      formType: "newsletter",
      email: email.trim(),
      submittedAt: new Date().toISOString(),
    });
    sending.current = false;

    if (outcome.ok) {
      setEmail("");
      setStatus({ kind: "sent", message: "You're on the list. Thank you for signing up." });
    } else {
      console.warn(`[Hakim Digital] ${outcome.ownerHint}`);
      setStatus({
        kind: "error",
        message:
          outcome.reason === "not-configured"
            ? "Sign-up isn't connected yet, so your email was not saved."
            : "We couldn't save your email. Please try again in a moment.",
        hint: outcome.ownerHint,
      });
    }
  }

  const busy = status.kind === "sending";
  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Newsletter sign-up" className="w-full max-w-[30rem]">
      <label htmlFor="newsletter-email" className="block text-[1.15rem] font-semibold text-mist-50">
        Practical automation ideas, by email
      </label>
      <div className="mt-4 flex flex-col gap-3 min-[480px]:flex-row">
        <input
          id="newsletter-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="name@company.com"
          value={email}
          disabled={busy}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status.kind !== "idle") setStatus({ kind: "idle" });
          }}
          aria-invalid={status.kind === "error" ? true : undefined}
          aria-describedby="newsletter-status"
          className={controlStyle}
        />
        <Button type="submit" variant="outline" disabled={busy} className="min-w-28">
          {busy ? <LoaderCircle className="size-5 animate-spin" aria-label="Signing up" /> : "Sign up"}
        </Button>
      </div>
      <div id="newsletter-status" role="status" className="mt-3 min-h-6 text-[0.95rem] leading-snug">
        {status.message && (
          <p className={status.kind === "sent" ? "text-cyan-400" : "text-danger-300"}>{status.message}</p>
        )}
        {import.meta.env.DEV && status.hint && <p className="mt-1">Only you see this: {status.hint}</p>}
      </div>
    </form>
  );
}
