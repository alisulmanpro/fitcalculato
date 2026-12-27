import MarkdownViewer from '@/lib/MarkdownViewer';
import ToolSidebar from '@/components/ui/tool/ToolSidebar';
import { DynamicHero } from '@/components/categories/dynamic-page';
import { getAllCategories } from '@/lib/categoryData';
import { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { notFound, permanentRedirect } from 'next/navigation';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const categoryData = getAllCategories();
    const blog = categoryData
        .flatMap((item) => item.relatedBlogs)
        .find((item) => item.id === slug);

    if (!blog) {
        return {
            title: 'Blog Not Found',
            description: 'The requested guide or blog could not be found.',
        };
    }

    return {
        metadataBase: new URL('https://fitcalculato.com'),
        title: blog.SEO_title,
        description: blog.SEO_description,
        alternates: {
            canonical: blog.SEO_canonical,
        },
        openGraph: {
            title: blog.title,
            description: blog.excerpt,
            url: `https://fitcalculato.com${blog.SEO_canonical}`,
            siteName: 'FitCalculato',
            type: 'article',
        },
    };
}

export default async function Page({
    params,
}: Props) {
    const { slug } = await params;

    const categoryData: CategoryData[] = getAllCategories();
    const blog = categoryData
        .flatMap((item) => item.relatedBlogs)
        .find((blog) => blog.id === slug);

    if (!blog) {
        // Old links used a capital letter (/blogs/what-Is-zone-2-training).
        // This can't be a next.config redirect: those ignore case and would loop.
        const lowerSlug = slug.toLowerCase();
        if (lowerSlug !== slug && categoryData.some((item) => item.relatedBlogs.some((b) => b.id === lowerSlug))) {
            permanentRedirect(`/blogs/${lowerSlug}`);
        }
        notFound();
    }

    const articleJsonLd = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": blog.title,
        "description": blog.SEO_description,
        "image": `https://fitcalculato.com${blog.image}`,
        "mainEntityOfPage": `https://fitcalculato.com${blog.SEO_canonical}`,
        "author": {
            "@type": "Person",
            "name": "Muhammad Noman Akram",
            "url": "https://fitcalculato.com/author",
        },
        "publisher": {
            "@type": "Organization",
            "name": "FitCalculato",
            "url": "https://fitcalculato.com",
            "logo": { "@type": "ImageObject", "url": "https://fitcalculato.com/logo.png" },
        },
    };

    return (
        <main className="">
            <JsonLd data={articleJsonLd} />

            <DynamicHero title={blog.title} description={blog.excerpt} image={blog.image} />
            <div className='grid grid-cols-1 md:grid-cols-7 gap-5 p-5 md:p-10 mx-auto'>
                <div className="col-span-1 md:col-span-5 flex flex-col gap-6">
                    <MarkdownViewer filePath={blog.link} />
                </div>
                <div className="col-span-1 md:col-span-2">
                    <div className="sticky top-20">
                        <ToolSidebar />
                    </div>
                </div>
            </div>
        </main>
    );
}
