"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { Property } from "@/lib/types";
import { formatRent } from "@/lib/format";
import { EmptyState, ErrorState } from "./States";

export default function OwnerDashboard() {
  const [items, setItems] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toDelete, setToDelete] = useState<Property | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/properties", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not load listings.");
      setItems(data.properties);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load listings.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function confirmDelete() {
    if (!toDelete) return;
    setDeleting(true);
    setDeleteError(null);
    try {
      const res = await fetch(`/api/properties/${toDelete._id}`, { method: "DELETE" });
      // 404 means it's already gone, which is the outcome we wanted anyway.
      if (!res.ok && res.status !== 404) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Could not delete the property.");
      }
      setItems((prev) => prev.filter((p) => p._id !== toDelete._id));
      setToDelete(null);
    } catch (e) {
      setDeleteError(e instanceof Error ? e.message : "Could not delete the property.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
            Demo only · no login
          </span>
          <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Owner dashboard</h1>
          <p className="mt-1 text-slate-600">Add, edit or remove listings. Changes show up for seekers straight away.</p>
        </div>
        <Link href="/owner/new" className="btn-primary self-start sm:self-auto">+ Add property</Link>
      </div>

      {loading ? (
        <div className="space-y-3" aria-busy="true">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 animate-pulse rounded-xl bg-brand-50" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={load} />
      ) : items.length === 0 ? (
        <EmptyState
          title="No listings yet"
          message="Add your first property and it will appear in the seeker view."
          action={<Link href="/owner/new" className="btn-primary">+ Add property</Link>}
        />
      ) : (
        <ul className="space-y-3">
          {items.map((p) => (
            <li key={p._id} className="flex flex-col gap-4 rounded-2xl border border-brand-100 bg-white p-4 shadow-card sm:flex-row sm:items-center">
              <div className="h-20 w-full shrink-0 overflow-hidden rounded-lg bg-brand-50 sm:w-28">
                {p.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.imageUrl} alt="" className="h-full w-full object-cover" />
                ) : null}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold">{p.title}</p>
                <p className="text-sm text-slate-600">
                  {p.locality} · {p.type} · {formatRent(p.rent)}/month
                </p>
                <span
                  className={`mt-1.5 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    p.available ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {p.available ? "Available" : "Occupied"}
                </span>
              </div>
              <div className="flex gap-2">
                <Link href={`/properties/${p._id}`} className="btn-outline">View</Link>
                <Link href={`/owner/${p._id}/edit`} className="btn-outline">Edit</Link>
                <button
                  type="button"
                  className="btn border border-red-200 bg-white text-red-600 hover:bg-red-50"
                  onClick={() => {
                    setDeleteError(null);
                    setToDelete(p);
                  }}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {toDelete && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-brand-900/50 p-4" role="dialog" aria-modal="true" aria-labelledby="del-title">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 id="del-title" className="font-display text-xl font-semibold">Delete this listing?</h2>
            <p className="mt-2 text-sm text-slate-600">
              <strong>{toDelete.title}</strong> will be removed permanently and will disappear from the seeker view.
            </p>
            {deleteError && <p role="alert" className="mt-3 text-sm text-red-600">{deleteError}</p>}
            <div className="mt-6 flex justify-end gap-3">
              <button className="btn-outline" onClick={() => setToDelete(null)} disabled={deleting}>Cancel</button>
              <button className="btn-danger" onClick={confirmDelete} disabled={deleting}>
                {deleting ? "Deleting…" : "Yes, delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
