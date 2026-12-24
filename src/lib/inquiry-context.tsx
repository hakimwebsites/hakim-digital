import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { ServiceOption } from "../config/form-options";
import { scrollToSection } from "./scroll";

/** Lets any button on the page open the inquiry form with choices filled in. */
type Prefill = { service: ServiceOption; packageName: string | null; requestId: number };

type InquiryContextValue = {
  prefill: Prefill | null;
  openInquiry: (service?: ServiceOption, packageName?: string) => void;
};

const InquiryContext = createContext<InquiryContextValue | null>(null);

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [prefill, setPrefill] = useState<Prefill | null>(null);

  const openInquiry = useCallback((service?: ServiceOption, packageName?: string) => {
    if (service) {
      setPrefill((previous) => ({
        service,
        packageName: packageName ?? null,
        requestId: (previous?.requestId ?? 0) + 1,
      }));
    }
    scrollToSection("contact", "field-fullName");
  }, []);

  const value = useMemo(() => ({ prefill, openInquiry }), [prefill, openInquiry]);
  return <InquiryContext value={value}>{children}</InquiryContext>;
}

export function useInquiry() {
  const context = useContext(InquiryContext);
  if (!context) throw new Error("useInquiry must be used inside <InquiryProvider>");
  return context;
}
