import Link from "next/link";
import React from "react";
import type { Metadata } from "next";
import { getAllCalculators } from "@/lib/categoryData";

export const metadata: Metadata = {
  title: "All Fitness Calculators | FitCalculato",
  description: "Browse every free FitCalculato tool, including the Zone 2 heart rate calculator and the VO2 max calculator. No sign-up needed.",
  alternates: { canonical: "/explore" },
  openGraph: {
    title: "All Fitness Calculators | FitCalculato",
    description: "Browse every free FitCalculato tool, including the Zone 2 heart rate calculator and the VO2 max calculator. No sign-up needed.",
    url: "/explore",
    siteName: "FitCalculato",
    type: "website",
  },
};

export default function ExplorePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="hero bg-base-200 min-h-[60vh]">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-5xl font-bold">Explore Our Tools</h1>
            <p className="py-6">
              Discover a wide range of calculators designed to help you track, improve,
              and optimize your fitness journey. Start with our cardio and endurance calculators.
            </p>
            <Link href="/categories/cardio-and-endurance" className="btn btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {getAllCalculators().map((calc) => (
            <div key={calc.id} className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h2 className="card-title">{calc.title}</h2>
                <p>{calc.description}</p>
                <div className="card-actions justify-end mt-4">
                  <Link href={`/calculators/${calc.slug}`} className="btn btn-sm btn-outline">Calculate</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
