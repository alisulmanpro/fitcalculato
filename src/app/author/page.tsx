import type { Metadata } from "next";
import AuthorProfile from "@/components/pages/AuthorProfile";

export const metadata: Metadata = {
  alternates: { canonical: "/author" },
  title: "Muhammad Noman Akram - Author Profile | FitCalculato",
  description: "Learn more about Muhammad Noman Akram, Health & Fitness Data Specialist & Lead Developer at FitCalculato. Access his science-backed fitness calculators and articles.",
  openGraph: {
    title: "Muhammad Noman Akram - Author Profile | FitCalculato",
    description: "Learn more about Muhammad Noman Akram, Health & Fitness Data Specialist & Lead Developer at FitCalculato. Access his science-backed fitness calculators and articles.",
    url: "https://fitcalculato.com/author",
    siteName: "FitCalculato",
    type: "profile",
  },
};

export default function AuthorPage() {
  return <AuthorProfile />;
}
