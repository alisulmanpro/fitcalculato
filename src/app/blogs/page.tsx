import type { Metadata } from "next";
import BlogsClient from "./BlogsClient";

export const metadata: Metadata = {
  title: "Zone 2 & Heart Rate Training Guides | FitCalculato",
  description: "Plain-English guides to Zone 2 training: heart rate by age, zone charts, the formulas behind the numbers, and the sources for each one.",
  alternates: { canonical: "/blogs" },
  openGraph: {
    title: "Zone 2 & Heart Rate Training Guides | FitCalculato",
    description: "Plain-English guides to Zone 2 training: heart rate by age, zone charts, the formulas behind the numbers, and the sources for each one.",
    url: "/blogs",
    siteName: "FitCalculato",
    type: "website",
  },
};

export default function BlogsPage() {
  return <BlogsClient />;
}
