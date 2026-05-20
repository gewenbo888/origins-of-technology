"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { acc } from "@/lib/accents";
import { aspects } from "@/data/aspects";
import { thinkers, thinkerBySlug } from "@/data/thinkers";
import Reveal from "./Reveal";

export default function ThinkerDetail({ slug }: { slug: string }) {
  const { t } = useLang();
  const p = thinkerBySlug(slug);
  if (!p) return null;
  const a = aspects.find((x) => x.slug === p.aspect);
  const c = acc(a?.accent ?? "ember");

  const pos = thinkers.findIndex((x) => x.slug === p.slug);
  const prev = thinkers[(pos - 1 + thinkers.length) % thinkers.length];
  const next = thinkers[(pos + 1) % thinkers.length];

  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
      <Link href="/thinkers" className="font-mono text-[11px] uppercase tracking-[0.16em] text-dim transition-colors hover:text-text">
        ← {t({ en: "The thinkers", zh: "思想者" })}
      </Link>

      <header className="mt-8 border-b border-line/60 pb-9">
        <span className={`block h-1 w-10 ${c.dot}`} />
        <h1 className="monumental mt-5 text-[clamp(2rem,5vw,3.1rem)] font-light leading-[1.04] text-text">
          {t({ en: p.name, zh: p.zhName })}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11.5px] tracking-[0.06em] text-muted">
          <span>{p.life}</span>
          <span className="text-dim">·</span>
          <span>{t(p.role)}</span>
          {a && (
            <>
              <span className="text-dim">·</span>
              <Link href={`/aspect/${a.slug}`} className={`${c.text} hover:underline`}>{t(a.short)}</Link>
            </>
          )}
        </div>
      </header>

      <Reveal>
        <p className="display mt-10 text-balance text-[21px] leading-[1.5] text-text-2">{t(p.idea)}</p>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="my-9 rounded-sm border border-line bg-bg-2/60 p-6">
          <p className="micro mb-3 text-muted">{t({ en: "Key work", zh: "核心著作" })}</p>
          <p className="display text-[18px] text-text">{t(p.work)}</p>
        </div>
      </Reveal>

      {p.body.map((b, i) => (
        <Reveal key={i} delay={0.04}>
          <div className="prose-oot mt-6">
            <p>{t(b)}</p>
          </div>
        </Reveal>
      ))}

      <Reveal>
        <blockquote className={`my-12 border-l-2 pl-6 ${c.border}`}>
          <p className="display text-balance text-[19px] leading-[1.55] text-text">“{t(p.quote)}”</p>
          <footer className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-dim">— {t({ en: p.name, zh: p.zhName })}</footer>
        </blockquote>
      </Reveal>

      <nav className="mt-16 flex items-stretch justify-between gap-4 border-t border-line/60 pt-8">
        <Link href={`/thinker/${prev.slug}`} className="group flex-1">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-dim">← {t({ en: "Prev", zh: "上一位" })}</span>
          <p className="display mt-1 text-[15px] text-muted transition-colors group-hover:text-text">{t({ en: prev.name, zh: prev.zhName })}</p>
        </Link>
        <Link href={`/thinker/${next.slug}`} className="group flex-1 text-right">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-dim">{t({ en: "Next", zh: "下一位" })} →</span>
          <p className="display mt-1 text-[15px] text-muted transition-colors group-hover:text-text">{t({ en: next.name, zh: next.zhName })}</p>
        </Link>
      </nav>
    </article>
  );
}
