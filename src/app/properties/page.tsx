import { Suspense } from "react";
import ExploreClient from "@/components/ExploreClient";
import { CardSkeletons } from "@/components/States";

export const metadata = { title: "Explore properties | GharPadharo" };

export default function PropertiesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold sm:text-4xl">Explore rentals in Dehradun</h1>
      <p className="mb-8 mt-2 text-slate-600">Search by title or locality, then narrow down by type and budget.</p>
      <Suspense fallback={<CardSkeletons />}>
        <ExploreClient />
      </Suspense>
    </div>
  );
}
