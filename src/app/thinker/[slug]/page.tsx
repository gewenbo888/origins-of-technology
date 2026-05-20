import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { thinkers, thinkerBySlug } from "@/data/thinkers";
import ThinkerDetail from "@/components/ThinkerDetail";

export function generateStaticParams() {
  return thinkers.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = thinkerBySlug(params.slug);
  if (!p) return {};
  const desc = `${p.life} · ${p.role.en}. ${p.idea.en}`.slice(0, 180);
  return {
    title: `${p.name} · ${p.zhName} — The Origins of Technology`,
    description: desc,
    alternates: { canonical: `/thinker/${p.slug}` },
    openGraph: { title: `${p.name} on the origins of technology`, description: desc, url: `/thinker/${p.slug}`, type: "article" },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  if (!thinkerBySlug(params.slug)) notFound();
  return <ThinkerDetail slug={params.slug} />;
}
