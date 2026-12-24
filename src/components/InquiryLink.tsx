import type { ReactNode } from "react";
import type { ServiceOption } from "../config/form-options";
import { useInquiry } from "../lib/inquiry-context";
import { ButtonLink } from "./Button";

type Props = {
  children: ReactNode;
  service?: ServiceOption;
  packageName?: string;
  variant?: "primary" | "light" | "outline";
  className?: string;
  onOpen?: () => void;
};

/** A button that opens the inquiry form, optionally with a service preselected. */
export function InquiryLink({ children, service, packageName, onOpen, ...style }: Props) {
  const { openInquiry } = useInquiry();
  return (
    <ButtonLink
      {...style}
      href="#contact"
      onClick={(event) => {
        event.preventDefault();
        onOpen?.();
        openInquiry(service, packageName);
      }}
    >
      {children}
    </ButtonLink>
  );
}
