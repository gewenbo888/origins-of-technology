"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="relative z-10 mt-24 border-t border-line/60 bg-bg-2/60">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono text-ember text-base leading-none">✦</span>
              <span className="monumental text-base text-text">{t({ en: "The Origins of Technology", zh: "技术的起源" })}</span>
            </div>
            <p className="mt-3 text-[13.5px] leading-relaxed text-muted text-pretty">
              {t({
                en: "Eight simultaneous origins of the made world — biological, material, cognitive, mythic, philosophical, combinatorial, economic, cosmic. From the first struck stone to the present.",
                zh: "造物世界的八重同时起源——生物、物质、认知、神话、哲学、组合、经济、宇宙。自第一块被敲击的石头，直至今日。",
              })}
            </p>
          </div>
          <div className="flex flex-col gap-2.5 font-mono text-[12px] uppercase tracking-[0.12em] text-muted">
            <Link href="/aspects" className="hover:text-text">{t({ en: "The Eight Aspects", zh: "八重维度" })}</Link>
            <Link href="/thresholds" className="hover:text-text">{t({ en: "Foundational Thresholds", zh: "奠基性门槛" })}</Link>
            <Link href="/thinkers" className="hover:text-text">{t({ en: "The Thinkers", zh: "思想者" })}</Link>
            <Link href="/timeline" className="hover:text-text">{t({ en: "Deep-Time Timeline", zh: "深时间线" })}</Link>
          </div>
          <div className="flex flex-col gap-2.5 font-mono text-[12px] uppercase tracking-[0.12em] text-muted">
            <a href="https://psyverse.fun/pay?src=origins-of-technology&sku=master" target="_blank" rel="noopener noreferrer" className="text-ember hover:opacity-80">{t({ en: "Reality Sovereignty ($29/$49)", zh: "《现实主权》(¥99/¥199)" })}</a>
            <a href="https://psyverse.fun/pay?src=origins-of-technology&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="text-bronze-2 hover:opacity-80">{t({ en: "128 AI Kits ($59 Bundle)", zh: "128 套 AI 源码 ($59)" })}</a>
            <a href="https://sovereign-ai.psyverse.fun/?src=origins-of-technology&tier=starter#bundle-checkout" target="_blank" rel="noopener noreferrer" className="hover:text-text">{t({ en: "$9 Starter Pack", zh: "$9 核心 5 件套" })}</a>
            <a href="https://sovereign-ai.psyverse.fun/?src=origins-of-technology" target="_blank" rel="noopener noreferrer" className="hover:text-text">{t({ en: "130 Live x402 APIs", zh: "130 款在线 x402 工具" })}</a>
            <a href="https://ai-for-money.psyverse.fun/?src=origins-of-technology" target="_blank" rel="noopener noreferrer" className="hover:text-text">{t({ en: "AI for Money", zh: "AI 搞钱配方库" })}</a>
            <a href="https://psyverse.fun/payment?src=origins-of-technology" target="_blank" rel="noopener noreferrer" className="hover:text-text">{t({ en: "Direct Payment", zh: "统一收款通道" })}</a>
          </div>
        </div>
        <hr className="rule-etched my-8" />
        <div className="flex flex-col gap-2 text-[11.5px] text-dim sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono">
            {t({ en: "Part of the", zh: "隶属于" })}{" "}
            <a href="https://psyverse.fun" className="text-muted hover:text-ember">Psyverse</a>{" "}
            {t({ en: "portfolio by Gewenbo", zh: "作品集 · Gewenbo" })}
          </span>
          <span className="font-mono">© {new Date().getFullYear()} · {t({ en: "An essay in eight lenses", zh: "一篇八重透镜的随笔" })}</span>
        </div>
      </div>
    </footer>
  );
}
