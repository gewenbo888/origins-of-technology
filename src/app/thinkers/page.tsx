"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { acc } from "@/lib/accents";
import { aspects } from "@/data/aspects";
import { thinkers } from "@/data/thinkers";
import Reveal from "@/components/Reveal";

export default function ThinkersIndex() {
  const { t } = useLang();
  return (
    <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
      <Reveal>
        <p className="micro mb-4 text-bronze-2">{t({ en: "Those who asked first", zh: "最先发问的人" })}</p>
        <h1 className="monumental text-[clamp(2.2rem,5vw,3.4rem)] font-light leading-tight text-text">
          {t({ en: "The Thinkers", zh: "思想者" })}
        </h1>
        <p className="mt-5 max-w-2xl text-[16.5px] leading-relaxed text-muted text-pretty">
          {t({
            en: "From Aristotle's technē to Kauffman's adjacent possible — fifteen attempts, across twenty-three centuries, to say what technology is and where it comes from.",
            zh: "从亚里士多德的「技艺」（technē）到考夫曼的「相邻可能」——跨越二十三个世纪的十五次尝试，去言说技术究竟是什么、又从何而来。",
          })}
        </p>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {thinkers.map((p, i) => {
          const a = aspects.find((x) => x.slug === p.aspect);
          const c = acc(a?.accent ?? "ember");
          return (
            <Reveal key={p.slug} delay={(i % 6) * 0.03}>
              <Link href={`/thinker/${p.slug}`} className={`card group flex h-full flex-col p-5 ${c.borderHover}`}>
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="display text-[18px] leading-tight text-text">{t({ en: p.name, zh: p.zhName })}</h2>
                  <span className="shrink-0 font-mono text-[10.5px] text-dim">{p.life}</span>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <span className={`h-1 w-4 ${c.dot}`} />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{t(p.role)}</span>
                </div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted text-pretty">{t(p.idea)}</p>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
