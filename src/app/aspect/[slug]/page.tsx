import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { aspects, aspectBySlug } from "@/data/aspects";
import AspectDetail from "@/components/AspectDetail";

export function generateStaticParams() {
  return aspects.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = aspectBySlug(params.slug);
  if (!a) return {};
  const desc = a.thesis.en.slice(0, 180);
  return {
    title: `${a.name.en} · ${a.name.zh} — The Origins of Technology`,
    description: desc,
    alternates: { canonical: `/aspect/${a.slug}` },
    openGraph: { title: `${a.name.en} — The Origins of Technology`, description: desc, url: `/aspect/${a.slug}`, type: "article" },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  if (!aspectBySlug(params.slug)) notFound();
  return <AspectDetail slug={params.slug} />;
}
