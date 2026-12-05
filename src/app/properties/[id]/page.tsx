import Link from "next/link";
import { getProperty } from "@/lib/properties";
import { formatRent } from "@/lib/format";
import type { Property } from "@/lib/types";
import { EmptyState, ErrorState } from "@/components/States";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function PropertyDetailsPage({ params }: Props) {
  const { id } = await params;

  let property: Property | null = null;
  let failed = false;
  try {
    property = await getProperty(id);
  } catch (e) {
    console.error("Property details failed", e);
    failed = true;
  }

  const back = (
    <Link href="/properties" className="btn-primary">
      Back to all properties
    </Link>
  );

  if (failed) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <ErrorState message="We couldn't load this listing right now. Please refresh in a moment." />
        <div className="mt-6 text-center">{back}</div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <EmptyState
          title="This listing isn't available"
          message="It may have been removed by the owner, or the link is incorrect."
          action={back}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link href="/properties" className="text-sm font-semibold text-brand-600 hover:underline">
        ← Back to all properties
      </Link>

      <div className="mt-5 grid gap-8 lg:grid-cols-[3fr_2fr]">
        <div className="overflow-hidden rounded-2xl border border-brand-100 bg-brand-50">
          {property.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={property.imageUrl} alt={property.title} className="aspect-[4/3] w-full object-cover" />
          ) : (
            <div className="grid aspect-[4/3] place-items-center text-brand-500">No photo provided</div>
          )}
        </div>

        <div className="flex flex-col">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-600">{property.type}</span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                property.available ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-700"
              }`}
            >
              {property.available ? "Available now" : "Currently occupied"}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">{property.title}</h1>
          <p className="mt-2 text-slate-600">{property.locality}, Dehradun</p>

          <p className="mt-6">
            <span className="text-4xl font-extrabold">{formatRent(property.rent)}</span>
            <span className="text-slate-500"> /month</span>
          </p>

          {property.description && <p className="mt-6 leading-relaxed text-slate-700">{property.description}</p>}

          <h2 className="mt-8 text-sm font-bold uppercase tracking-wider text-brand-600">Amenities</h2>
          {property.amenities.length > 0 ? (
            <ul className="mt-3 flex flex-wrap gap-2">
              {property.amenities.map((a) => (
                <li key={a} className="rounded-lg border border-brand-100 bg-white px-3 py-1.5 text-sm font-medium">
                  {a}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-slate-500">The owner hasn't listed any amenities.</p>
          )}
        </div>
      </div>
    </div>
  );
}
