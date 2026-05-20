import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { thresholds, thresholdBySlug } from "@/data/thresholds";
import ThresholdDetail from "@/components/ThresholdDetail";

export function generateStaticParams() {
  return thresholds.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const th = thresholdBySlug(params.slug);
  if (!th) return {};
  const desc = `${th.when.en} · ${th.place.en}. ${th.what.en}`.slice(0, 180);
  return {
    title: `${th.name.en} · ${th.name.zh} — The Origins of Technology`,
    description: desc,
    alternates: { canonical: `/threshold/${th.slug}` },
    openGraph: { title: `${th.name.en} — A Threshold of Technology`, description: desc, url: `/threshold/${th.slug}`, type: "article" },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  if (!thresholdBySlug(params.slug)) notFound();
  return <ThresholdDetail slug={params.slug} />;
}
