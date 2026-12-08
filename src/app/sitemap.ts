import type { MetadataRoute } from 'next';
import { getAllBlogs, getAllCalculators, getAllCategories } from '@/lib/categoryData';

const baseUrl = 'https://fitcalculato.com';

const staticPaths = [
  '', '/explore', '/blogs', '/about', '/author', '/contact', '/faqs',
  '/join', '/disclaimer', '/privacy', '/terms',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const calculatorPaths = getAllCalculators().flatMap((calc) => {
    const path = `/calculators/${calc.slug}`;
    const guidePaths = (calc.guide ?? []).map((guide) =>
      guide.type === 'main' ? `${path}/guide` : `${path}/guide/${guide.id}`
    );
    return [path, ...guidePaths];
  });

  const categoryPaths = getAllCategories().map((category) => `/categories/${category.slug}`);
  const blogPaths = getAllBlogs().map((blog) => `/blogs/${blog.id}`);

  // No lastModified: there is no real edit date to report.
  return [...staticPaths, ...calculatorPaths, ...categoryPaths, ...blogPaths].map((path) => ({
    url: `${baseUrl}${path}`,
  }));
}
