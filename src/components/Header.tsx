"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import LangToggle from "./LangToggle";
import type { Bi } from "@/lib/types";

const NAV: { href: string; label: Bi }[] = [
  { href: "/aspects", label: { en: "Aspects", zh: "维度" } },
  { href: "/thresholds", label: { en: "Thresholds", zh: "门槛" } },
  { href: "/thinkers", label: { en: "Thinkers", zh: "思想者" } },
  { href: "/timeline", label: { en: "Timeline", zh: "时间线" } },
];

export default function Header() {
  const { t } = useLang();
  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link href="/" className="group flex items-baseline gap-2.5">
          <span className="font-mono text-ember text-[15px] leading-none transition-transform group-hover:scale-110">✦</span>
          <span className="monumental text-[15px] tracking-tight text-text">
            {t({ en: "Origins of Technology", zh: "技术的起源" })}
          </span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="font-mono text-[11.5px] uppercase tracking-[0.13em] text-muted transition-colors hover:text-text"
            >
              {t(n.label)}
            </Link>
          ))}
        </nav>
        <LangToggle />
      </div>
    </header>
  );
}
