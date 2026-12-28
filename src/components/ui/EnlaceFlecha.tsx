import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Props = { href: string; children: ReactNode; oscuro?: boolean };

export function EnlaceFlecha({ href, children, oscuro = false }: Props) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline ${
        oscuro ? "text-cian" : "text-cian-oscuro"
      }`}
    >
      {children}
      <ArrowRight
        size={18}
        aria-hidden="true"
        className="transition-transform duration-150 group-hover:translate-x-1"
      />
    </Link>
  );
}
