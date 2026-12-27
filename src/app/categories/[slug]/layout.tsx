import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategoryData } from "@/lib/categoryData";

interface Props {
  params: Promise<{ slug: string }>;
}

// The page is a client component, so its metadata and 404 check live here.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryData(slug);
  if (!category) return { title: "Page Not Found" };

  const title = `${category.heroTitle} | FitCalculato`;
  const url = `/categories/${slug}`;
  return {
    title,
    description: category.heroDescription,
    alternates: { canonical: url },
    openGraph: { title, description: category.heroDescription, url, siteName: "FitCalculato", type: "website" },
  };
}

export default async function CategoryLayout({ children, params }: Props & { children: React.ReactNode }) {
  const { slug } = await params;
  if (!getCategoryData(slug)) notFound();
  return children;
}
