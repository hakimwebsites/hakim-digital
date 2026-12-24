import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { NAV_LINKS } from "../config/site";
import { InquiryLink } from "./InquiryLink";
import { Logo } from "./Logo";

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((current) => (current === entry.target.id ? "" : current));
        }
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return active;
}

export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu if the window grows to desktop size.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => desktop.matches && menu.current?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const openMenu = () => {
    menu.current?.showModal();
    setOpen(true);
  };
  const closeMenu = () => {
    // Unlock scrolling right away so the jump to a section can start.
    document.documentElement.style.overflow = "";
    menu.current?.close();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled ? "border-white/10 bg-ink-950/80 backdrop-blur-xl" : "border-transparent"
      }`}
    >
      <div className="shell flex h-18 items-center justify-between gap-6">
        <a href="#top" aria-label="Hakim Digital, back to top" className="py-2">
          <Logo />
        </a>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={active === link.id ? "true" : undefined}
                  className="group/nav relative block px-4 py-2.5 text-[0.98rem] font-medium text-mist-200 transition-colors hover:text-white aria-[current]:text-white"
                >
                  {link.label}
                  <span className="absolute inset-x-4 bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-cyan-400 transition-transform duration-300 ease-settle group-hover/nav:scale-x-100 group-aria-[current]/nav:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <InquiryLink className="hidden! px-5! py-2.5! text-[0.98rem]! lg:inline-flex!">Start a Project</InquiryLink>
        <button
          type="button"
          onClick={openMenu}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label="Open menu"
          className="-mr-2 grid size-12 place-items-center rounded-full text-mist-50 lg:hidden"
        >
          <Menu className="size-6" />
        </button>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        className="menu-dialog m-0 h-dvh max-h-none w-full max-w-none bg-ink-950 text-mist-50 backdrop:bg-ink-950/60"
      >
        <div className="flex min-h-full flex-col">
          <div className="shell flex h-18 shrink-0 items-center justify-between">
            <Logo />
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="-mr-2 grid size-12 place-items-center rounded-full"
            >
              <X className="size-6" />
            </button>
          </div>
          <nav aria-label="Mobile" className="shell flex flex-1 flex-col justify-between gap-8 pt-6 pb-10">
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.id} className="border-b border-white/10">
                  <a
                    href={`#${link.id}`}
                    onClick={closeMenu}
                    className="block py-4 text-[1.7rem] leading-tight font-semibold tracking-[-0.02em] [font-stretch:116%]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <InquiryLink onOpen={closeMenu} className="w-full">
              Start a Project
            </InquiryLink>
          </nav>
        </div>
      </dialog>
    </header>
  );
}
