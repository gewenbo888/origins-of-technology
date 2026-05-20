"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { acc } from "@/lib/accents";
import { thresholds } from "@/data/thresholds";
import Reveal from "@/components/Reveal";

export default function ThresholdsIndex() {
  const { t } = useLang();
  const ordered = [...thresholds].sort((a, b) => a.index - b.index);
  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
      <Reveal>
        <p className="micro mb-4 text-flint">{t({ en: "Ten doors that did not close", zh: "十扇未曾再合上的门" })}</p>
        <h1 className="monumental text-[clamp(2.2rem,5vw,3.4rem)] font-light leading-tight text-text">
          {t({ en: "Foundational Thresholds", zh: "奠基性的门槛" })}
        </h1>
        <p className="mt-5 max-w-2xl text-[16.5px] leading-relaxed text-muted text-pretty">
          {t({
            en: "Some inventions are reversible; these are not. Each was a one-way door — once walked through, no society went back. They are the load-bearing events in the long story of the made world.",
            zh: "有些发明是可逆的；而这些不是。每一个都是一扇单向的门——一旦走过，便没有哪个社会再回得去。它们是造物世界这部漫长故事里，承重的那些事件。",
          })}
        </p>
      </Reveal>

      <div className="relative mt-14">
        <span className="absolute left-[15px] top-2 bottom-2 w-px bg-line" aria-hidden />
        <div className="flex flex-col gap-4">
          {ordered.map((th, i) => {
            const c = acc(th.accent);
            return (
              <Reveal key={th.slug} delay={(i % 5) * 0.03}>
                <Link href={`/threshold/${th.slug}`} className="group relative flex gap-5 pl-0">
                  <span className={`relative z-10 mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-bg-2 text-[15px] ${c.text}`}>
                    {th.glyph}
                  </span>
                  <div className={`card flex-1 p-5 ${c.borderHover}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h2 className="display text-[18px] text-text">{t(th.name)}</h2>
                      <span className={`font-mono text-[11px] tracking-[0.08em] ${c.text}`}>{t(th.when)}</span>
                    </div>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-muted text-pretty">{t(th.what)}</p>
                    <p className="mt-2 font-mono text-[10.5px] tracking-[0.06em] text-dim">{t(th.place)}</p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
