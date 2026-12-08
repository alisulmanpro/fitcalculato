"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IoIosSearch } from "react-icons/io";
import { getAllCalculators } from "@/lib/categoryData";
import { searchCalculators } from "@/lib/searchCalculators";

export default function HomeSearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const results = searchCalculators(getAllCalculators(), query);

  // Enter or the button opens the best match; with an empty box it shows the list.
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim() && results.length > 0) {
      router.push(`/calculators/${results[0].slug}`);
    } else {
      setOpen(true);
    }
  };

  return (
    <div
      className="w-full max-w-2xl relative"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <form
        role="search"
        onSubmit={handleSubmit}
        className="w-full rounded-[14px] shadow-sm flex items-center focus-within:shadow-md transition-shadow bg-[#f2f4f6] p-1"
      >
        <IoIosSearch className="text-3xl ml-2 text-slate-500 shrink-0" />
        <input
          type="search"
          aria-label="Search calculators"
          className="w-full min-w-0 bg-transparent border-none outline-none px-2 py-4 text-lg text-[#1C2333] placeholder:text-base"
          placeholder="Search calculators (e.g., Zone 2, VO2 Max)..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
        />
        <button type="submit" className="btn btn-primary h-12 px-6 rounded-xl transition-colors mx-1">
          Calculate
        </button>
      </form>

      {open && (
        <ul className="absolute left-0 right-0 top-full mt-2 z-20 bg-base-100 border border-base-300 rounded-xl shadow-lg text-left overflow-hidden">
          {results.map((calc) => (
            <li key={calc.id}>
              <Link href={`/calculators/${calc.slug}`} className="block px-4 py-3 hover:bg-base-200 focus:bg-base-200">
                <span className="block font-semibold text-[#1C2333]">{calc.title}</span>
                <span className="block text-sm text-slate-500">{calc.description}</span>
              </Link>
            </li>
          ))}
          {results.length === 0 && (
            <li className="px-4 py-3 text-slate-500">No calculator found. Try &quot;Zone 2&quot; or &quot;VO2&quot;.</li>
          )}
        </ul>
      )}
    </div>
  );
}
