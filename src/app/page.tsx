"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { acc } from "@/lib/accents";
import { aspects } from "@/data/aspects";
import { thresholds } from "@/data/thresholds";
import { thinkers } from "@/data/thinkers";
import EmberField from "@/components/EmberField";
import AspectGlyph from "@/components/AspectGlyph";
import Reveal from "@/components/Reveal";

export default function Home() {
  const { t } = useLang();
  const orderedThresholds = [...thresholds].sort((a, b) => a.index - b.index);

  return (
    <>
      {/* ───────────────── Hero ───────────────── */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden border-b border-line/50">
        <EmberField className="pointer-events-none absolute inset-0 z-0 opacity-90" />
        <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-bg/40 via-transparent to-bg" />
        <div className="relative z-10 mx-auto w-full max-w-5xl px-5 py-24 sm:px-8">
          <Reveal>
            <p className="label mb-7 text-ember/90">
              {t({ en: "An atlas in eight lenses · Psyverse", zh: "八重透镜的图谱 · Psyverse" })}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="monumental text-balance text-[clamp(2.6rem,7vw,5.6rem)] font-light leading-[0.98] tracking-tight text-text">
              {t({ en: "The Origins of Technology", zh: "技术的起源" })}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-8 max-w-2xl text-balance text-[18px] leading-relaxed text-text-2 sm:text-[20px]">
              {t({
                en: "Technology has no single origin. It has eight — and they all happen at once. Where the made world comes from, read through the stone, the body, the mind, the myth, the meaning, the mechanism, the market, and the cosmos.",
                zh: "技术没有单一的起源。它有八重——而且同时发生。造物的世界从何而来？请透过石头、身体、心智、神话、意义、机制、市场与宇宙，去逐一阅读。",
              })}
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/aspects"
                className="group inline-flex items-center gap-2 border border-ember/50 bg-ember/10 px-5 py-2.5 font-mono text-[12px] uppercase tracking-[0.14em] text-ember-2 transition-colors hover:bg-ember/20"
              >
                {t({ en: "Enter the eight aspects", zh: "进入八重维度" })}
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
              <Link
                href="/timeline"
                className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-text"
              >
                {t({ en: "Or walk the timeline ↓", zh: "或沿时间线前行 ↓" })}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────────── Thesis ───────────────── */}
      <section className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
        <Reveal>
          <p className="micro mb-6 text-muted">{t({ en: "The Claim", zh: "命题" })}</p>
          <p className="display text-balance text-[24px] leading-[1.5] text-text sm:text-[27px]">
            {t({
              en: "We ask “when was technology invented” as if there were a date. But the first stone tool predates our species; tool use predates our genus; and the deepest roots reach into evolution and energy themselves. The origin is not a moment. It is a set of overlapping beginnings — each true, none complete on its own.",
              zh: "我们追问「技术是何时被发明的」，仿佛它有一个确切的日期。但第一件石器比我们这个物种更古老；工具的使用比我们所属的「属」更古老；而最深的根系，一直延伸到演化与能量本身。起源并非某一个瞬间，而是一组彼此交叠的开端——每一个都为真，却没有任何一个能独自道尽全部。",
            })}
          </p>
        </Reveal>
      </section>

      {/* ───────────────── The Eight Aspects ───────────────── */}
      <section className="border-y border-line/50 bg-bg-2/40">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <Reveal>
            <div className="mb-12 flex items-end justify-between gap-6">
              <div>
                <p className="micro mb-3 text-ember/80">{t({ en: "I — VIII", zh: "其一 — 其八" })}</p>
                <h2 className="monumental text-[clamp(1.8rem,4vw,2.8rem)] font-light leading-tight text-text">
                  {t({ en: "Eight Origins, at Once", zh: "八重起源，同时发生" })}
                </h2>
              </div>
              <Link href="/aspects" className="hidden shrink-0 font-mono text-[11.5px] uppercase tracking-[0.14em] text-muted hover:text-ember sm:block">
                {t({ en: "All aspects →", zh: "全部维度 →" })}
              </Link>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {aspects.map((a, i) => {
              const c = acc(a.accent);
              return (
                <Reveal key={a.slug} delay={(i % 4) * 0.05}>
                  <Link
                    href={`/aspect/${a.slug}`}
                    className={`group relative flex h-full flex-col bg-bg-2 p-6 transition-colors hover:bg-surface ${c.borderHover}`}
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <span className={`${c.text} opacity-90`}>
                        <AspectGlyph slug={a.slug} className="h-9 w-9" />
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.2em] text-dim">{a.glyph}</span>
                    </div>
                    <h3 className="display text-[19px] leading-snug text-text">{t(a.name)}</h3>
                    <p className={`mt-1 font-mono text-[10.5px] uppercase tracking-[0.18em] ${c.text} opacity-80`}>{t(a.short)}</p>
                    <p className="mt-4 text-[13.5px] leading-relaxed text-muted text-pretty">{t(a.question)}</p>
                    <span className="mt-5 inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-dim transition-colors group-hover:text-text">
                      {t({ en: "Read", zh: "阅读" })} <span className="transition-transform group-hover:translate-x-0.5">→</span>
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────────── Thresholds ───────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <Reveal>
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="micro mb-3 text-flint">{t({ en: "Doors that did not close", zh: "未曾再合上的门" })}</p>
              <h2 className="monumental text-[clamp(1.8rem,4vw,2.8rem)] font-light leading-tight text-text">
                {t({ en: "Foundational Thresholds", zh: "奠基性的门槛" })}
              </h2>
            </div>
            <Link href="/thresholds" className="hidden shrink-0 font-mono text-[11.5px] uppercase tracking-[0.14em] text-muted hover:text-flint-2 sm:block">
              {t({ en: "All ten →", zh: "全部十重 →" })}
            </Link>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {orderedThresholds.slice(0, 6).map((th, i) => {
            const c = acc(th.accent);
            return (
              <Reveal key={th.slug} delay={(i % 3) * 0.05}>
                <Link href={`/threshold/${th.slug}`} className={`card group flex h-full flex-col p-5 ${c.borderHover}`}>
                  <div className="mb-3 flex items-center justify-between">
                    <span className={`text-[20px] leading-none ${c.text}`}>{th.glyph}</span>
                    <span className="font-mono text-[10.5px] tracking-[0.16em] text-dim">{t(th.when)}</span>
                  </div>
                  <h3 className="display text-[17px] text-text">{t(th.name)}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted text-pretty">{t(th.what)}</p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ───────────────── Thinkers ───────────────── */}
      <section className="border-y border-line/50 bg-bg-2/40">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <Reveal>
            <div className="mb-10 flex items-end justify-between gap-6">
              <div>
                <p className="micro mb-3 text-bronze-2">{t({ en: "Those who asked first", zh: "最先发问的人" })}</p>
                <h2 className="monumental text-[clamp(1.8rem,4vw,2.8rem)] font-light leading-tight text-text">
                  {t({ en: "The Thinkers", zh: "思想者" })}
                </h2>
              </div>
              <Link href="/thinkers" className="hidden shrink-0 font-mono text-[11.5px] uppercase tracking-[0.14em] text-muted hover:text-bronze-2 sm:block">
                {t({ en: "All thinkers →", zh: "全部思想者 →" })}
              </Link>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {thinkers.slice(0, 10).map((p, i) => {
              const a = aspects.find((x) => x.slug === p.aspect);
              const c = acc(a?.accent ?? "ember");
              return (
                <Reveal key={p.slug} delay={(i % 5) * 0.04}>
                  <Link href={`/thinker/${p.slug}`} className={`card group flex h-full flex-col p-4 ${c.borderHover}`}>
                    <span className={`mb-2 h-1 w-6 ${c.dot}`} />
                    <h3 className="display text-[15.5px] leading-tight text-text">{t({ en: p.name, zh: p.zhName })}</h3>
                    <p className="mt-0.5 font-mono text-[10px] text-dim">{p.life}</p>
                    <p className="mt-2 text-[12px] leading-snug text-muted text-pretty">{t(p.idea)}</p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────────── Closing ───────────────── */}
      <section className="relative mx-auto max-w-3xl px-5 py-28 text-center sm:px-8">
        <Reveal>
          <p className="display text-balance text-[26px] leading-[1.5] text-text sm:text-[30px]">
            {t({
              en: "From the first star to the first chip, one process runs through: the universe building structure against the dark. Technology is the part of that story we are inside of.",
              zh: "从第一颗恒星到第一块芯片，有一个过程贯穿始终：宇宙逆着黑暗，建造结构。技术，是这个故事里我们身处其中的那一段。",
            })}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <Link
            href="/aspect/cosmic"
            className="group mt-10 inline-flex items-center gap-2 border border-aspect-cosmic/50 bg-aspect-cosmic/10 px-5 py-2.5 font-mono text-[12px] uppercase tracking-[0.14em] text-aspect-cosmic transition-colors hover:bg-aspect-cosmic/20"
          >
            {t({ en: "Read the cosmic aspect", zh: "阅读宇宙的维度" })}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </Reveal>
      </section>
    </>
  );
}
