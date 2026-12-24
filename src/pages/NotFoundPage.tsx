import { ButtonLink } from "../components/Button";
import { Logo } from "../components/Logo";

export function NotFoundPage() {
  return (
    <main className="shell flex min-h-svh flex-col py-7">
      <a href={import.meta.env.BASE_URL} aria-label="Hakim Digital home" className="self-start">
        <Logo />
      </a>
      <div className="my-auto max-w-[44rem] py-16">
        <svg viewBox="0 0 420 60" className="mb-10 w-full max-w-[26rem]" fill="none" aria-hidden="true">
          <rect x="2" y="8" width="44" height="44" rx="11" stroke="#6b98ff" strokeWidth="2.5" />
          <path d="M46 30h118c14 0 18 14 30 14" stroke="#48e1ff" strokeWidth="3" strokeLinecap="round" />
          <path d="M238 16c10 0 14 14 26 14h110" stroke="#8b9abf" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 9" />
          <rect x="374" y="8" width="44" height="44" rx="11" stroke="#8b9abf" strokeWidth="2.5" />
        </svg>
        <h1 className="text-title">This page isn't connected to anything.</h1>
        <p className="mt-5 text-[1.12rem]">The address may have changed or been typed incorrectly.</p>
        <ButtonLink href={import.meta.env.BASE_URL} className="mt-9">
          Go to the home page
        </ButtonLink>
      </div>
    </main>
  );
}
