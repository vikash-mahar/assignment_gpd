import Link from "next/link";
import type { Property } from "@/lib/types";
import { formatRent } from "@/lib/format";

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <Link
      href={`/properties/${property._id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-card transition hover:-translate-y-0.5 hover:border-brand-200"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-50">
        {property.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={property.imageUrl}
            alt={property.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center text-sm text-brand-500">No photo</div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-brand-600">
          {property.type}
        </span>
        <span
          className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-xs font-bold ${
            property.available ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-700"
          }`}
        >
          {property.available ? "Available" : "Occupied"}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-display text-lg font-semibold leading-snug text-brand-900">{property.title}</h3>
        <p className="flex items-center gap-1.5 text-sm text-slate-600">
          <svg viewBox="0 0 24 24" className="h-4 w-4 text-brand-500" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          {property.locality}, Dehradun
        </p>
        <div className="mt-auto flex items-end justify-between pt-2">
          <p>
            <span className="text-xl font-extrabold text-brand-900">{formatRent(property.rent)}</span>
            <span className="text-sm text-slate-500"> /month</span>
          </p>
          <span className="text-sm font-semibold text-brand-600 group-hover:underline">View details</span>
        </div>
      </div>
    </Link>
  );
}
