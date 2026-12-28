import Link from "next/link";

/* Logotipo tipográfico provisional, hasta tener la versión final en vector. */
export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="RED AI, inicio"
      className="inline-flex min-h-11 items-center text-[1.375rem] leading-none font-extrabold tracking-[-0.03em] text-white [font-stretch:120%]"
    >
      RED<span className="ml-1.5 text-cian">AI</span>
    </Link>
  );
}
