"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Property } from "@/lib/types";
import { PROPERTY_TYPES } from "@/lib/types";
import PropertyCard from "./PropertyCard";
import { CardSkeletons, EmptyState, ErrorState } from "./States";

export default function ExploreClient() {
  const router = useRouter();
  const params = useSearchParams();

  const [q, setQ] = useState(params.get("q") ?? "");
  const [type, setType] = useState(params.get("type") ?? "");
  const [maxRent, setMaxRent] = useState(params.get("maxRent") ?? "");
  const [debouncedQ, setDebouncedQ] = useState(q);

  const [items, setItems] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const requestId = useRef(0);

  // Debounce the search box so we don't hit the API on every keystroke.
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQ(q), 300);
    return () => clearTimeout(t);
  }, [q]);

  const load = useCallback(async () => {
    const id = ++requestId.current;
    setLoading(true);
    setError(null);

    const qs = new URLSearchParams();
    if (debouncedQ.trim()) qs.set("q", debouncedQ.trim());
    if (type) qs.set("type", type);
    if (maxRent && Number(maxRent) > 0) qs.set("maxRent", maxRent);

    try {
      const res = await fetch(`/api/properties?${qs.toString()}`, { cache: "no-store" });
      const data = await res.json();
      if (id !== requestId.current) return; // a newer request already won
      if (!res.ok) throw new Error(data.error || "Could not load properties.");
      setItems(data.properties);
    } catch (e) {
      if (id !== requestId.current) return;
      setError(e instanceof Error ? e.message : "Could not load properties.");
    } finally {
      if (id === requestId.current) setLoading(false);
    }

    // Keep the URL shareable without adding history entries.
    const query = qs.toString();
    router.replace(query ? `/properties?${query}` : "/properties", { scroll: false });
  }, [debouncedQ, type, maxRent, router]);

  useEffect(() => {
    load();
  }, [load]);

  const hasFilters = Boolean(q || type || maxRent);
  const reset = () => {
    setQ("");
    setDebouncedQ("");
    setType("");
    setMaxRent("");
  };

  return (
    <div>
      <form
        onSubmit={(e) => e.preventDefault()}
        className="grid gap-4 rounded-2xl border border-brand-100 bg-white p-4 shadow-card sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto] lg:items-end"
      >
        <div>
          <label htmlFor="q" className="label">Search</label>
          <input
            id="q"
            className="input"
            placeholder="Title or locality, e.g. Rajpur"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="type" className="label">Property type</label>
          <select id="type" className="input" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">All types</option>
            {PROPERTY_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="maxRent" className="label">Max rent (₹/month)</label>
          <input
            id="maxRent"
            type="number"
            min={1}
            inputMode="numeric"
            className="input"
            placeholder="e.g. 9000"
            value={maxRent}
            onChange={(e) => setMaxRent(e.target.value)}
          />
        </div>
        <button type="button" onClick={reset} disabled={!hasFilters} className="btn-outline">
          Reset
        </button>
      </form>

      <p className="mt-6 text-sm text-slate-600" aria-live="polite">
        {loading ? "Loading properties…" : error ? "" : `${items.length} ${items.length === 1 ? "property" : "properties"} found`}
      </p>

      <div className="mt-4">
        {loading ? (
          <CardSkeletons />
        ) : error ? (
          <ErrorState message={error} onRetry={load} />
        ) : items.length === 0 ? (
          <EmptyState
            title="No properties match"
            message={
              hasFilters
                ? "Try a different locality, raise the maximum rent or switch the property type."
                : "There are no listings yet. Owners can add the first one from the dashboard."
            }
            action={hasFilters ? <button onClick={reset} className="btn-primary">Reset filters</button> : undefined}
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => (
              <PropertyCard key={p._id} property={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
