"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { acc } from "@/lib/accents";
import { aspects } from "@/data/aspects";
import { thresholds, thresholdBySlug } from "@/data/thresholds";
import Reveal from "./Reveal";

export default function ThresholdDetail({ slug }: { slug: string }) {
  const { t } = useLang();
  const th = thresholdBySlug(slug);
  if (!th) return null;
  const c = acc(th.accent);

  const ordered = [...thresholds].sort((x, y) => x.index - y.index);
  const pos = ordered.findIndex((x) => x.slug === th.slug);
  const prev = ordered[(pos - 1 + ordered.length) % ordered.length];
  const next = ordered[(pos + 1) % ordered.length];

  const related = th.aspects.map((s) => aspects.find((a) => a.slug === s)).filter(Boolean);

  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
      <Link href="/thresholds" className="font-mono text-[11px] uppercase tracking-[0.16em] text-dim transition-colors hover:text-text">
        ← {t({ en: "Foundational thresholds", zh: "奠基性门槛" })}
      </Link>

      <header className="mt-8 border-b border-line/60 pb-9">
        <div className="flex items-center justify-between">
          <span className={`text-[34px] leading-none ${c.text}`}>{th.glyph}</span>
          <span className="font-mono text-[12px] tracking-[0.2em] text-dim">
            {String(th.index).padStart(2, "0")} / 10
          </span>
        </div>
        <h1 className="monumental mt-6 text-[clamp(2rem,5vw,3.2rem)] font-light leading-[1.04] text-text">{t(th.name)}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[11.5px] tracking-[0.06em] text-muted">
          <span className={c.text}>{t(th.when)}</span>
          <span className="text-dim">·</span>
          <span>{t(th.place)}</span>
        </div>
      </header>

      <Reveal>
        <p className="display mt-10 text-balance text-[21px] leading-[1.5] text-text-2">{t(th.what)}</p>
      </Reveal>

      {th.body.map((b, i) => (
        <Reveal key={i} delay={0.04}>
          <div className="prose-oot mt-7">
            <p>{t(b)}</p>
          </div>
        </Reveal>
      ))}

      <Reveal>
        <div className="my-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2">
          <div className="bg-bg-2 p-6">
            <p className="micro mb-3 text-muted">{t({ en: "What it unlocked", zh: "它开启了什么" })}</p>
            <p className="text-[15px] leading-relaxed text-text-2">{t(th.consequence)}</p>
          </div>
          <div className="bg-bg-2 p-6">
            <p className="micro mb-3 text-muted">{t({ en: "The evidence", zh: "证据" })}</p>
            <p className="text-[15px] leading-relaxed text-text-2">{t(th.evidence)}</p>
          </div>
        </div>
      </Reveal>

      {related.length > 0 && (
        <Reveal>
          <section className="border-t border-line/60 pt-8">
            <p className="micro mb-4 text-muted">{t({ en: "Seen through", zh: "透过哪些维度看" })}</p>
            <div className="flex flex-wrap gap-2.5">
              {related.map((a) => a && (
                <Link
                  key={a.slug}
                  href={`/aspect/${a.slug}`}
                  className={`border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${acc(a.accent).border} ${acc(a.accent).text} hover:bg-surface`}
                >
                  {t(a.short)}
                </Link>
              ))}
            </div>
          </section>
        </Reveal>
      )}

      <nav className="mt-16 flex items-stretch justify-between gap-4 border-t border-line/60 pt-8">
        <Link href={`/threshold/${prev.slug}`} className="group flex-1">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-dim">← {t({ en: "Earlier", zh: "更早" })}</span>
          <p className="display mt-1 text-[15px] text-muted transition-colors group-hover:text-text">{t(prev.name)}</p>
        </Link>
        <Link href={`/threshold/${next.slug}`} className="group flex-1 text-right">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-dim">{t({ en: "Later", zh: "更晚" })} →</span>
          <p className="display mt-1 text-[15px] text-muted transition-colors group-hover:text-text">{t(next.name)}</p>
        </Link>
      </nav>
    </article>
  );
}
