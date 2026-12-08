import type { Metadata } from "next";
import BlogsClient from "./BlogsClient";

export const metadata: Metadata = {
  alternates: { canonical: "/blogs" },
};

export default function BlogsPage() {
  return <BlogsClient />;
}
