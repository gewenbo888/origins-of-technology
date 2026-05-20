"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { acc } from "@/lib/accents";
import { aspects, aspectBySlug } from "@/data/aspects";
import { thinkers } from "@/data/thinkers";
import { thresholds } from "@/data/thresholds";
import AspectGlyph from "./AspectGlyph";
import Reveal from "./Reveal";

export default function AspectDetail({ slug }: { slug: string }) {
  const { t } = useLang();
  const a = aspectBySlug(slug);
  if (!a) return null;
  const c = acc(a.accent);

  const ordered = [...aspects].sort((x, y) => x.index - y.index);
  const pos = ordered.findIndex((x) => x.slug === a.slug);
  const prev = ordered[(pos - 1 + ordered.length) % ordered.length];
  const next = ordered[(pos + 1) % ordered.length];

  const figs = a.figures.map((s) => thinkers.find((p) => p.slug === s)).filter(Boolean);
  const ths = a.thresholds.map((s) => thresholds.find((p) => p.slug === s)).filter(Boolean);

  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
      <Link href="/aspects" className="font-mono text-[11px] uppercase tracking-[0.16em] text-dim transition-colors hover:text-text">
        ← {t({ en: "The eight aspects", zh: "八重维度" })}
      </Link>

      <header className="mt-8 border-b border-line/60 pb-9">
        <div className="flex items-center justify-between">
          <span className={`${c.text}`}><AspectGlyph slug={a.slug} className="h-12 w-12" /></span>
          <span className="font-mono text-[12px] tracking-[0.22em] text-dim">{a.glyph} / VIII</span>
        </div>
        <p className={`mt-6 font-mono text-[11px] uppercase tracking-[0.2em] ${c.text}`}>{t(a.short)}</p>
        <h1 className="monumental mt-2 text-[clamp(2rem,5vw,3.2rem)] font-light leading-[1.04] text-text">{t(a.name)}</h1>
        <p className="mt-4 font-mono text-[11.5px] tracking-[0.08em] text-muted">{t(a.era)}</p>
      </header>

      <Reveal>
        <p className="display mt-10 text-balance text-[21px] leading-[1.5] text-text-2">{t(a.question)}</p>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="prose-oot mt-8">
          <p className="!text-[17px] !leading-[1.9] !text-text">{t(a.thesis)}</p>
        </div>
      </Reveal>

      {a.sections.map((s, i) => (
        <Reveal key={i} delay={0.04}>
          <section className="mt-12">
            <h2 className="display flex items-baseline gap-3 text-[22px] text-text">
              <span className={`font-mono text-[13px] ${c.text}`}>{String(i + 1).padStart(2, "0")}</span>
              {t(s.heading)}
            </h2>
            <div className="prose-oot mt-4">
              <p>{t(s.body)}</p>
            </div>
          </section>
        </Reveal>
      ))}

      <Reveal>
        <blockquote className={`my-14 border-l-2 pl-6 ${c.border}`}>
          <p className="display text-balance text-[20px] leading-[1.55] text-text">“{t(a.pull)}”</p>
        </blockquote>
      </Reveal>

      <Reveal>
        <section className="mt-12">
          <p className="micro mb-4 text-muted">{t({ en: "In short", zh: "要点" })}</p>
          <ul className="space-y-3">
            {a.takeaways.map((k, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-text-2">
                <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${c.dot}`} />
                {t(k)}
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      {(figs.length > 0 || ths.length > 0) && (
        <Reveal>
          <section className="mt-14 grid grid-cols-1 gap-8 border-t border-line/60 pt-10 sm:grid-cols-2">
            {figs.length > 0 && (
              <div>
                <p className="micro mb-4 text-muted">{t({ en: "Thinkers", zh: "相关思想者" })}</p>
                <div className="flex flex-col gap-2">
                  {figs.map((p) => p && (
                    <Link key={p.slug} href={`/thinker/${p.slug}`} className="group flex items-baseline justify-between gap-3 text-[14.5px] text-text-2 transition-colors hover:text-text">
                      <span className="display">{t({ en: p.name, zh: p.zhName })}</span>
                      <span className="font-mono text-[10px] text-dim group-hover:text-muted">{p.life}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {ths.length > 0 && (
              <div>
                <p className="micro mb-4 text-muted">{t({ en: "Thresholds", zh: "相关门槛" })}</p>
                <div className="flex flex-col gap-2">
                  {ths.map((p) => p && (
                    <Link key={p.slug} href={`/threshold/${p.slug}`} className="group flex items-baseline justify-between gap-3 text-[14.5px] text-text-2 transition-colors hover:text-text">
                      <span className="display">{t(p.name)}</span>
                      <span className="font-mono text-[10px] text-dim group-hover:text-muted">{t(p.when)}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </section>
        </Reveal>
      )}

      <nav className="mt-16 flex items-stretch justify-between gap-4 border-t border-line/60 pt-8">
        <Link href={`/aspect/${prev.slug}`} className="group flex-1">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-dim">← {t({ en: "Prev", zh: "上一重" })}</span>
          <p className="display mt-1 text-[15px] text-muted transition-colors group-hover:text-text">{t(prev.name)}</p>
        </Link>
        <Link href={`/aspect/${next.slug}`} className="group flex-1 text-right">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-dim">{t({ en: "Next", zh: "下一重" })} →</span>
          <p className="display mt-1 text-[15px] text-muted transition-colors group-hover:text-text">{t(next.name)}</p>
        </Link>
      </nav>
    </article>
  );
}
