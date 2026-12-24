import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { isWhatsAppConfigured, whatsAppLink } from "../lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

const style =
  "fixed right-4 bottom-20 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_-8px_rgb(0_0_0/0.7)] transition-transform duration-200 hover:scale-105 active:scale-95 sm:right-6 sm:bottom-20";

/** Floating chat button. The number and message live in src/config/integrations.ts. */
export function WhatsAppButton() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  if (isWhatsAppConfigured) {
    return (
      <a href={whatsAppLink()} target="_blank" rel="noopener noreferrer" className={style} aria-label="Chat with us on WhatsApp">
        <WhatsAppIcon className="size-7" />
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        className={style}
        aria-label="Chat with us on WhatsApp"
        aria-expanded={open}
        aria-controls="whatsapp-notice"
        onClick={() => setOpen((value) => !value)}
      >
        <WhatsAppIcon className="size-7" />
      </button>
      <div id="whatsapp-notice" role="status" className="contents">
        {open && (
          <div className="panel-in glass fixed right-4 bottom-22 z-40 w-[min(21rem,calc(100vw-2rem))] rounded-2xl p-5 pr-12 text-[0.98rem] leading-snug text-mist-200 sm:right-6 sm:bottom-24">
            <p className="font-semibold text-mist-50">WhatsApp isn't connected yet</p>
            <p className="mt-1.5">
              Please use the{" "}
              <a href="#contact" onClick={() => setOpen(false)} className="text-cyan-400 underline underline-offset-4">
                project form
              </a>{" "}
              for now.
            </p>
            {import.meta.env.DEV && (
              <p className="mt-3 border-t border-white/12 pt-3 text-[0.9rem]">
                Site owner: add your number as WHATSAPP_NUMBER in src/config/integrations.ts.
              </p>
            )}
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute top-3 right-3 grid size-8 place-items-center rounded-full text-mist-300 hover:bg-white/10 hover:text-white"
            >
              <X className="size-4" />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
