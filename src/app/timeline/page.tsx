"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { acc } from "@/lib/accents";
import { timeline } from "@/data/timeline";
import Reveal from "@/components/Reveal";

export default function TimelinePage() {
  const { t } = useLang();
  // oldest first
  const events = [...timeline].sort((a, b) => b.yearsBP - a.yearsBP);
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <Reveal>
        <p className="micro mb-4 text-ember/80">{t({ en: "7 million years, in one descent", zh: "七百万年，一路下行" })}</p>
        <h1 className="monumental text-[clamp(2.2rem,5vw,3.4rem)] font-light leading-tight text-text">
          {t({ en: "Deep-Time Timeline", zh: "深时间线" })}
        </h1>
        <p className="mt-5 max-w-2xl text-[16.5px] leading-relaxed text-muted text-pretty">
          {t({
            en: "The making began before us and accelerates after us. Read top to bottom: from the first hominins to the transistor, the same impulse compounding.",
            zh: "造物，始于我们之前，又在我们之后加速。请自上而下阅读：从最早的古人类到晶体管，是同一种冲动在不断复利。",
          })}
        </p>
      </Reveal>

      <div className="relative mt-14 pl-8">
        <span className="absolute left-[11px] top-1 bottom-1 w-px bg-gradient-to-b from-line via-line-2 to-line" aria-hidden />
        <div className="flex flex-col gap-9">
          {events.map((e, i) => {
            const c = acc(e.accent);
            const inner = (
              <>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <span className={`font-mono text-[12px] tracking-[0.06em] ${c.text}`}>{t(e.when)}</span>
                  {e.threshold && (
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-dim">
                      {t({ en: "threshold", zh: "门槛" })}
                    </span>
                  )}
                </div>
                <h2 className="display mt-1 text-[18px] leading-snug text-text">{t(e.title)}</h2>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted text-pretty">{t(e.blurb)}</p>
              </>
            );
            return (
              <Reveal key={i} delay={(i % 6) * 0.02}>
                <div className="relative">
                  <span className={`absolute -left-[26px] top-1.5 h-3 w-3 rounded-full border-2 border-bg ${c.dot}`} aria-hidden />
                  {e.threshold ? (
                    <Link href={`/threshold/${e.threshold}`} className="group block transition-opacity hover:opacity-90">
                      {inner}
                      <span className="mt-1 inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-dim group-hover:text-text">
                        {t({ en: "Open threshold →", zh: "查看门槛 →" })}
                      </span>
                    </Link>
                  ) : (
                    <div>{inner}</div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
