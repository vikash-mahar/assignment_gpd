"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { COMMON_AMENITIES, PROPERTY_TYPES, type Property } from "@/lib/types";

type FieldErrors = Record<string, string>;

export default function PropertyForm({ property }: { property?: Property }) {
  const router = useRouter();
  const editing = Boolean(property);

  const [title, setTitle] = useState(property?.title ?? "");
  const [locality, setLocality] = useState(property?.locality ?? "");
  const [type, setType] = useState<string>(property?.type ?? "PG");
  const [rent, setRent] = useState(property ? String(property.rent) : "");
  const [available, setAvailable] = useState(property?.available ?? true);
  const [imageUrl, setImageUrl] = useState(property?.imageUrl ?? "");
  const [description, setDescription] = useState(property?.description ?? "");
  const [amenities, setAmenities] = useState<string[]>(property?.amenities ?? []);
  const [custom, setCustom] = useState("");

  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const toggleAmenity = (a: string) =>
    setAmenities((prev) => (prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]));

  const addCustom = () => {
    const v = custom.trim();
    if (v && !amenities.some((a) => a.toLowerCase() === v.toLowerCase())) setAmenities((p) => [...p, v]);
    setCustom("");
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setErrors({});
    setFormError(null);

    const payload = { title, locality, type, rent, available, imageUrl, description, amenities };
    try {
      const res = await fetch(editing ? `/api/properties/${property!._id}` : "/api/properties", {
        method: editing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setFormError(data.error || "Could not save. Please try again.");
        setSaving(false);
        return;
      }
      router.push("/owner");
      router.refresh();
    } catch {
      setFormError("Network problem. Check your connection and try again.");
      setSaving(false);
    }
  }

  const err = (k: string) =>
    errors[k] ? <p className="mt-1.5 text-sm text-red-600" role="alert">{errors[k]}</p> : null;

  const extraAmenities = amenities.filter((a) => !COMMON_AMENITIES.includes(a));

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6 rounded-2xl border border-brand-100 bg-white p-5 shadow-card sm:p-8">
      {formError && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {formError}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="title" className="label">Title *</label>
          <input id="title" className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Cedar Stay" />
          {err("title")}
        </div>
        <div>
          <label htmlFor="locality" className="label">Locality *</label>
          <input id="locality" className="input" value={locality} onChange={(e) => setLocality(e.target.value)} placeholder="Rajpur Road" />
          {err("locality")}
        </div>
        <div>
          <label htmlFor="type" className="label">Property type *</label>
          <select id="type" className="input" value={type} onChange={(e) => setType(e.target.value)}>
            {PROPERTY_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {err("type")}
        </div>
        <div>
          <label htmlFor="rent" className="label">Monthly rent (₹) *</label>
          <input id="rent" type="number" inputMode="numeric" className="input" value={rent} onChange={(e) => setRent(e.target.value)} placeholder="8000" />
          {err("rent")}
        </div>
      </div>

      <div>
        <label htmlFor="imageUrl" className="label">Image URL <span className="font-normal text-slate-500">(optional)</span></label>
        <input id="imageUrl" className="input" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://…" />
        {err("imageUrl")}
      </div>

      <div>
        <label htmlFor="description" className="label">Description <span className="font-normal text-slate-500">(optional)</span></label>
        <textarea id="description" rows={4} className="input" value={description} onChange={(e) => setDescription(e.target.value)} />
        {err("description")}
      </div>

      <fieldset>
        <legend className="label">Amenities</legend>
        <div className="flex flex-wrap gap-2">
          {[...COMMON_AMENITIES, ...extraAmenities].map((a) => {
            const on = amenities.includes(a);
            return (
              <button
                key={a}
                type="button"
                onClick={() => toggleAmenity(a)}
                aria-pressed={on}
                className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
                  on ? "border-brand-500 bg-brand-500 text-white" : "border-brand-200 bg-white text-slate-700 hover:bg-brand-50"
                }`}
              >
                {a}
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex gap-2">
          <input
            className="input"
            placeholder="Add another amenity"
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addCustom();
              }
            }}
          />
          <button type="button" onClick={addCustom} className="btn-outline shrink-0">Add</button>
        </div>
        {err("amenities")}
      </fieldset>

      <label className="flex cursor-pointer items-center gap-3">
        <input type="checkbox" className="h-5 w-5 accent-brand-500" checked={available} onChange={(e) => setAvailable(e.target.checked)} />
        <span className="text-sm font-semibold">Currently available for rent</span>
      </label>

      <div className="flex flex-col-reverse gap-3 border-t border-brand-100 pt-6 sm:flex-row sm:justify-end">
        <button type="button" className="btn-outline" onClick={() => router.push("/owner")} disabled={saving}>
          Cancel
        </button>
        <button type="submit" className="btn-primary" disabled={saving}>
          {saving ? "Saving…" : editing ? "Save changes" : "Add property"}
        </button>
      </div>
    </form>
  );
}
