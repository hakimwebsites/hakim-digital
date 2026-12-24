import { ArrowRight, LoaderCircle, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  BUDGET_OPTIONS,
  CONTACT_METHODS,
  PRIORITY_COUNTRIES,
  SERVICE_OPTIONS,
} from "../../config/form-options";
import { N8N_WEBHOOK_URL } from "../../config/integrations";
import { COUNTRIES } from "../../lib/countries";
import { useInquiry } from "../../lib/inquiry-context";
import {
  EMPTY_INQUIRY,
  FIELD_ORDER,
  inquiryAsMessage,
  needsPhone,
  validateInquiry,
  type InquiryErrors,
  type InquiryValues,
} from "../../lib/inquiry-form";
import { createSubmissionId, sendToWebhook, type SubmitResult } from "../../lib/webhook";
import { isWhatsAppConfigured, whatsAppLink } from "../../lib/whatsapp";
import { Button, ButtonLink } from "../Button";
import { WhatsAppIcon } from "../WhatsAppIcon";
import { FieldError, SelectField, TextArea, TextField } from "./Field";

type Failure = Extract<SubmitResult, { ok: false }>;
type Status =
  | { state: "editing" }
  | { state: "sending" }
  | { state: "sent"; name: string; method: string }
  | { state: "failed"; failure: Failure };

const VISITOR_MESSAGE: Record<Failure["reason"], { title: string; text: string }> = {
  "not-configured": {
    title: "This form isn't connected yet",
    text: "Your inquiry was not sent. We are still setting up this form.",
  },
  timeout: {
    title: "We didn't get a confirmation",
    text: "The connection took too long, so we can't confirm your inquiry arrived. Your answers are still here. Please try again.",
  },
  unreachable: {
    title: "Your inquiry wasn't sent",
    text: "We couldn't reach our server. Check your internet connection and try again. Your answers are still here.",
  },
  "not-found": {
    title: "Your inquiry wasn't sent",
    text: "Our inquiry service is unavailable right now. Your answers are still here, so you can try again shortly.",
  },
  rejected: {
    title: "Your inquiry wasn't accepted",
    text: "Something in the request was refused. Check your details and try again.",
  },
  "server-error": {
    title: "Your inquiry wasn't sent",
    text: "Something went wrong on our side. Your answers are still here. Please try again in a moment.",
  },
};

export function ProjectInquiryForm() {
  const { prefill } = useInquiry();
  const [values, setValues] = useState<InquiryValues>(EMPTY_INQUIRY);
  const [packageName, setPackageName] = useState<string | null>(null);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>({ state: "editing" });

  const sending = useRef(false); // blocks a second submit before React re-renders
  const submissionId = useRef(""); // stays the same when the same inquiry is retried
  const trap = useRef<HTMLInputElement>(null);
  const result = useRef<HTMLDivElement>(null);

  // A "Get a Quote" button was pressed somewhere on the page.
  useEffect(() => {
    if (!prefill || sending.current) return;
    setValues((current) => ({ ...current, service: prefill.service }));
    setErrors(({ service: _cleared, ...others }) => others);
    setPackageName(prefill.packageName);
    setStatus({ state: "editing" });
  }, [prefill]);

  // Move attention to the outcome so keyboard and screen reader users hear it.
  useEffect(() => {
    if (status.state === "sent" || status.state === "failed") result.current?.focus();
  }, [status]);

  const set = (name: keyof InquiryValues) => (value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    // Once a field has an error, it clears as soon as the visitor fixes it.
    setErrors((current) => {
      if (Object.keys(current).length === 0) return current;
      const fresh = validateInquiry({ ...values, [name]: value });
      const next: InquiryErrors = {};
      for (const key of FIELD_ORDER) if (current[key] && fresh[key]) next[key] = fresh[key];
      return next;
    });
    if (name === "service") setPackageName(null);
  };

  const checkOnBlur = (name: keyof InquiryValues) => () => {
    if (!values[name].trim()) return; // don't scold people for passing an empty field
    const error = validateInquiry(values)[name];
    if (error) setErrors((current) => ({ ...current, [name]: error }));
  };

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (sending.current) return;

    const found = validateInquiry(values);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((name) => found[name]);
    if (firstInvalid) {
      setStatus({ state: "editing" });
      document.getElementById(`field-${firstInvalid}`)?.focus();
      return;
    }

    // Hidden field that people never see. Only automated spam fills it in.
    if (trap.current?.value) {
      setStatus({
        state: "failed",
        failure: { ok: false, reason: "rejected", ownerHint: "The hidden spam-trap field was filled in." },
      });
      return;
    }

    sending.current = true;
    submissionId.current ||= createSubmissionId();
    setStatus({ state: "sending" });

    // These are the field names you will see inside n8n, under "body".
    const outcome = await sendToWebhook(N8N_WEBHOOK_URL, {
      formType: "project-inquiry",
      submissionId: submissionId.current,
      submittedAt: new Date().toISOString(),
      fullName: values.fullName.trim(),
      businessName: values.businessName.trim(),
      email: values.email.trim(),
      whatsapp: values.whatsapp.trim(),
      country: values.country,
      service: values.service,
      package: packageName ?? "",
      budget: values.budget,
      description: values.description.trim(),
      preferredContact: values.contactMethod,
      pageUrl: window.location.href.split("#")[0],
    });
    sending.current = false;

    if (outcome.ok) {
      submissionId.current = "";
      setStatus({
        state: "sent",
        name: values.fullName.trim().split(/\s+/)[0] ?? "",
        method: values.contactMethod,
      });
      setValues(EMPTY_INQUIRY);
      setPackageName(null);
      setErrors({});
    } else {
      console.warn(`[Hakim Digital] ${outcome.ownerHint}`);
      setStatus({ state: "failed", failure: outcome });
    }
  }

  if (status.state === "sent") {
    return (
      <div ref={result} tabIndex={-1} role="status" className="panel-in py-6 outline-none sm:py-14">
        <svg viewBox="0 0 220 64" className="mb-9 w-52" fill="none" aria-hidden="true">
          <rect x="2" y="12" width="40" height="40" rx="10" stroke="#6b98ff" strokeWidth="2.5" />
          <path d="M12 26h20M12 34h13" stroke="#6b98ff" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M42 32H156" className="wire-live" data-on="true" pathLength={1} stroke="#48e1ff" strokeWidth="3" />
          <circle cx="186" cy="32" r="28" fill="#2a66ff" />
          <path d="m174 33 8 8 16-18" stroke="white" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h3 className="text-subtitle">Thank you, {status.name}. Your inquiry has been sent.</h3>
        <p className="mt-4 max-w-[34rem]">
          We'll read through your project and reply by{" "}
          {status.method === "Phone call" ? "phone" : status.method === "Email" ? "email" : "WhatsApp"}.
        </p>
        <Button variant="outline" className="mt-8" onClick={() => setStatus({ state: "editing" })}>
          Send another inquiry
        </Button>
      </div>
    );
  }

  const busy = status.state === "sending";
  const errorCount = Object.keys(errors).length;

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Project inquiry" aria-busy={busy}>
      <fieldset disabled={busy} className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <TextField
          name="fullName"
          label="Full name"
          autoComplete="name"
          value={values.fullName}
          onChange={(e) => set("fullName")(e.target.value)}
          onBlur={checkOnBlur("fullName")}
          error={errors.fullName}
        />
        <TextField
          name="businessName"
          label="Business name"
          optional
          autoComplete="organization"
          value={values.businessName}
          onChange={(e) => set("businessName")(e.target.value)}
        />
        <TextField
          name="email"
          label="Email address"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={values.email}
          onChange={(e) => set("email")(e.target.value)}
          onBlur={checkOnBlur("email")}
          error={errors.email}
        />
        <TextField
          name="whatsapp"
          label="WhatsApp number"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          optional={!needsPhone(values.contactMethod)}
          hint="Include the country code, for example +971 or +256."
          value={values.whatsapp}
          onChange={(e) => set("whatsapp")(e.target.value)}
          onBlur={checkOnBlur("whatsapp")}
          error={errors.whatsapp}
        />
        <SelectField
          name="country"
          label="Country"
          autoComplete="country-name"
          value={values.country}
          onChange={(e) => set("country")(e.target.value)}
          error={errors.country}
        >
          <option value="" disabled>
            Choose a country
          </option>
          {PRIORITY_COUNTRIES.map((country) => (
            <option key={country}>{country}</option>
          ))}
          <hr />
          {COUNTRIES.filter((country) => !PRIORITY_COUNTRIES.includes(country)).map((country) => (
            <option key={country}>{country}</option>
          ))}
        </SelectField>
        <SelectField
          name="service"
          label="Service required"
          value={values.service}
          onChange={(e) => set("service")(e.target.value)}
          error={errors.service}
        >
          <option value="" disabled>
            Choose a service
          </option>
          {SERVICE_OPTIONS.map((service) => (
            <option key={service}>{service}</option>
          ))}
        </SelectField>

        {packageName && (
          <p className="panel-in flex items-center justify-between gap-4 rounded-field bg-electric-500/18 py-2 pr-2 pl-4 text-mist-50 sm:col-span-2">
            <span>
              Quote for: <strong className="font-semibold">{packageName}</strong>
            </span>
            <button
              type="button"
              onClick={() => setPackageName(null)}
              aria-label={`Remove ${packageName} from this inquiry`}
              className="grid size-9 place-items-center rounded-full text-mist-200 hover:bg-white/10 hover:text-white"
            >
              <X className="size-4" />
            </button>
          </p>
        )}

        <div className="sm:col-span-2">
          <SelectField
            name="budget"
            label="Estimated budget"
            value={values.budget}
            onChange={(e) => set("budget")(e.target.value)}
            error={errors.budget}
          >
            <option value="" disabled>
              Choose a range (USD)
            </option>
            {BUDGET_OPTIONS.map((budget) => (
              <option key={budget}>{budget}</option>
            ))}
          </SelectField>
        </div>

        <fieldset className="sm:col-span-2">
          <legend className="mb-2 text-[0.98rem] font-medium text-mist-50">Preferred contact method</legend>
          <div className="grid gap-2.5 min-[420px]:grid-cols-3">
            {CONTACT_METHODS.map((method, index) => (
              <label
                key={method}
                className="flex cursor-pointer items-center gap-3 rounded-field border border-mist-400/45 bg-ink-950 px-4 py-3 text-mist-200 transition-colors hover:border-mist-300/70 has-checked:border-electric-400 has-checked:bg-electric-500/18 has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-cyan-400"
              >
                <input
                  type="radio"
                  name="contactMethod"
                  id={index === 0 ? "field-contactMethod" : undefined}
                  value={method}
                  checked={values.contactMethod === method}
                  onChange={() => set("contactMethod")(method)}
                  className="size-4 accent-electric-500 outline-none"
                />
                {method}
              </label>
            ))}
          </div>
          <FieldError name="contactMethod" error={errors.contactMethod} />
        </fieldset>

        <div className="sm:col-span-2">
          <TextArea
            name="description"
            label="Project description"
            placeholder="What do you want to build or automate, and what happens today?"
            value={values.description}
            onChange={(e) => set("description")(e.target.value)}
            onBlur={checkOnBlur("description")}
            error={errors.description}
          />
        </div>

        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label htmlFor="field-companyFax">Leave this empty</label>
          <input ref={trap} id="field-companyFax" name="companyFax" tabIndex={-1} autoComplete="off" />
        </div>
      </fieldset>

      {status.state === "failed" && (
        <div
          ref={result}
          tabIndex={-1}
          role="alert"
          className="panel-in mt-7 rounded-field border border-danger-300/50 bg-danger-300/8 p-5 outline-none"
        >
          <p className="font-semibold text-danger-300">{VISITOR_MESSAGE[status.failure.reason].title}</p>
          <p className="mt-1.5 text-mist-200">{VISITOR_MESSAGE[status.failure.reason].text}</p>
          {isWhatsAppConfigured && (
            <ButtonLink
              href={whatsAppLink(inquiryAsMessage(values, packageName))}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              className="mt-4"
            >
              <WhatsAppIcon className="size-5" /> Send it on WhatsApp instead
            </ButtonLink>
          )}
          {import.meta.env.DEV && (
            <p className="mt-4 border-t border-white/12 pt-4 text-[0.95rem] text-mist-300">
              <strong className="font-semibold text-mist-50">Only you see this (local development):</strong>{" "}
              {status.failure.ownerHint}
            </p>
          )}
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Button type="submit" disabled={busy} className="min-w-44">
          {busy ? (
            <>
              <LoaderCircle className="size-5 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              Send inquiry
              <ArrowRight className="size-[1.15em] transition-transform group-hover/button:translate-x-1" aria-hidden="true" />
            </>
          )}
        </Button>
        <p className="text-[0.95rem]" aria-live="polite">
          {busy
            ? "Sending your inquiry."
            : errorCount > 0
              ? `${errorCount} ${errorCount === 1 ? "field needs" : "fields need"} your attention.`
              : ""}
        </p>
      </div>
    </form>
  );
}
