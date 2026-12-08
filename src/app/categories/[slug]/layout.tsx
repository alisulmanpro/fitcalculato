import type { Metadata } from "next";

// The page is a client component, so its canonical URL is set here.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return { alternates: { canonical: `/categories/${slug}` } };
}

export default function CategoryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
