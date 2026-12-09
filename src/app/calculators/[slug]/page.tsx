import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import ZoneCalculator from '@/components/pages/zone';
import Vo2MaxCalculator from '@/components/pages/vo2max';
import {  getCalculatorBySlug } from '@/lib/categoryData';
import JsonLd from '@/components/JsonLd';

import { ZONE_2_KEYWORDS } from "@/lib/seoKeywords";

const tools: Record<string, {
  component: React.ComponentType<{ slug: string }>;
  title: string;
  description: string;
  keywords?: string[];
  canonical: string;
}> = {
  "zone-2-heart-rate-calculator": {
    component: ZoneCalculator,
    title:  getCalculatorBySlug("zone-2-heart-rate-calculator")?.SEO_tilte as string,
    description: getCalculatorBySlug("zone-2-heart-rate-calculator")?.SEO_description as string,
    canonical: getCalculatorBySlug("zone-2-heart-rate-calculator")?.SEO_canonical as string,
    keywords: ZONE_2_KEYWORDS,
  },
  "vo2-max-calculator": {
    component: Vo2MaxCalculator,
    title:  getCalculatorBySlug("vo2-max-calculator")?.SEO_tilte as string,
    description: getCalculatorBySlug("vo2-max-calculator")?.SEO_description as string,
    canonical: getCalculatorBySlug("vo2-max-calculator")?.SEO_canonical as string
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = tools[slug];

  if (!tool) {
    return {
      title: "Page Not Found",
    };
  }

  return {
    title: tool.title,
    description: tool.description,
    keywords: tool.keywords,
    alternates: {
      canonical: tool.canonical,
    },
    openGraph: {
      title: tool.title,
      description: tool.description,
      url: `https://fitcalculato.com${tool.canonical}`,
      siteName: "FitCalculato",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: tool.title,
      description: tool.description,
    },
  };
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = tools[slug];

  if (!tool) {
    notFound();
  }

  const ToolComponent = tool.component;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": getCalculatorBySlug(slug)?.title ?? tool.title,
    "url": `https://fitcalculato.com${tool.canonical}`,
    "applicationCategory": "HealthApplication",
    "operatingSystem": "All",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD",
    },
    "description": tool.description,
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <ToolComponent slug={slug} />
    </>
  );
}
