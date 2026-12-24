export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Smoothly scrolls to a section, keeps the URL in step and optionally moves focus. */
export function scrollToSection(id: string, focusId?: string) {
  const section = document.getElementById(id);
  if (!section) return;

  section.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);

  if (focusId) {
    // preventScroll keeps the browser from cancelling the smooth scroll. On touch
    // devices focus is skipped so the keyboard does not cover the form.
    if (window.matchMedia("(pointer: fine)").matches) {
      document.getElementById(focusId)?.focus({ preventScroll: true });
    }
  }
}
