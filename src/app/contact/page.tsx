import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact Us | FitCalculato",
  description:
    "Get in touch with the FitCalculato team. Submit questions, bug reports, feature requests, or partnership inquiries. We respond within 48 hours.",
  openGraph: {
    title: "Contact Us | FitCalculato",
    description:
      "Get in touch with the FitCalculato team. Submit questions, bug reports, feature requests, or partnership inquiries.",
    url: "https://fitcalculato.com/contact",
    siteName: "FitCalculato",
    type: "website",
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
