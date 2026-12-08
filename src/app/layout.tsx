import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CookieBanner from "@/components/ui/CookieBanner";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fitcalculato.com"),

  title: "Free Cardio & Endurance Calculators | Zone 2 & VO2 Max Tools",

  description:
    "Accurately calculate your Zone 2 training heart rate and VO2 max with our free, science-backed fitness calculators. Designed for beginners with step-by-step guides.",


  openGraph: {
    title: "Free Fitness & Health Calculators",
    description:
      "Free Zone 2 heart rate and VO2 max calculators based on published research, with step-by-step guides.",
    url: "https://fitcalculato.com",
    siteName: "Fitness Calculator",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Fitness Calculator",
  "url": "https://fitcalculato.com",
  "applicationCategory": "HealthApplication",
  "operatingSystem": "All",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD",
  },
  "description": "Free Zone 2 heart rate and VO2 max calculators based on published research.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="fitcalculato"
      className={`${montserrat.className} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9795496420608967" crossOrigin="anonymous"></script>
      </head>
      <body className="min-h-full flex flex-col user-none" suppressHydrationWarning>
        <Header />
        {children}
        <Footer />
        <CookieBanner />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
