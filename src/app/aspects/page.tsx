"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { acc } from "@/lib/accents";
import { aspects } from "@/data/aspects";
import AspectGlyph from "@/components/AspectGlyph";
import Reveal from "@/components/Reveal";

export default function AspectsIndex() {
  const { t } = useLang();
  const ordered = [...aspects].sort((a, b) => a.index - b.index);
  return (
    <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
      <Reveal>
        <p className="micro mb-4 text-ember/80">{t({ en: "I — VIII", zh: "其一 — 其八" })}</p>
        <h1 className="monumental text-[clamp(2.2rem,5vw,3.4rem)] font-light leading-tight text-text">
          {t({ en: "The Eight Aspects", zh: "八重维度" })}
        </h1>
        <p className="mt-5 max-w-2xl text-[16.5px] leading-relaxed text-muted text-pretty">
          {t({
            en: "Each aspect is a different lens on the same question — where does technology come from? Read alone, each is incomplete; read together, they triangulate something no single discipline can hold.",
            zh: "每一重维度，都是观看同一个问题的不同透镜——技术从何而来？单独去读，每一重都不完整；合在一起去读，它们便共同标定出任何单一学科都无法独自把握的东西。",
          })}
        </p>
      </Reveal>

      <div className="mt-12 flex flex-col gap-3">
        {ordered.map((a, i) => {
          const c = acc(a.accent);
          return (
            <Reveal key={a.slug} delay={(i % 4) * 0.04}>
              <Link
                href={`/aspect/${a.slug}`}
                className={`card group flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:gap-7 ${c.borderHover}`}
              >
                <div className="flex items-center gap-5 sm:w-64 sm:shrink-0">
                  <span className={`${c.text}`}><AspectGlyph slug={a.slug} className="h-10 w-10" /></span>
                  <div>
                    <span className="font-mono text-[11px] tracking-[0.18em] text-dim">{a.glyph}</span>
                    <h2 className="display text-[20px] leading-tight text-text">{t(a.name)}</h2>
                    <p className={`font-mono text-[10px] uppercase tracking-[0.16em] ${c.text} opacity-80`}>{t(a.short)}</p>
                  </div>
                </div>
                <p className="flex-1 text-[14.5px] leading-relaxed text-muted text-pretty">{t(a.question)}</p>
                <span className="hidden font-mono text-[11px] text-dim transition-colors group-hover:text-text sm:block">→</span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
