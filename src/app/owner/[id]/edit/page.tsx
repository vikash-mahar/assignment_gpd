import Link from "next/link";
import PropertyForm from "@/components/PropertyForm";
import { EmptyState, ErrorState } from "@/components/States";
import { getProperty } from "@/lib/properties";
import type { Property } from "@/lib/types";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit property (demo) | GharPadharo" };

export default async function EditPropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  let property: Property | null = null;
  let failed = false;
  try {
    property = await getProperty(id);
  } catch (e) {
    console.error("Edit page load failed", e);
    failed = true;
  }

  const back = (
    <Link href="/owner" className="btn-primary">
      Back to dashboard
    </Link>
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      {failed ? (
        <>
          <ErrorState message="Couldn't load this listing. Please try again." />
          <div className="mt-6 text-center">{back}</div>
        </>
      ) : !property ? (
        <EmptyState title="Listing not found" message="It may have already been deleted." action={back} />
      ) : (
        <>
          <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
            Demo only
          </span>
          <h1 className="mb-6 mt-3 font-display text-3xl font-semibold">Edit {property.title}</h1>
          <PropertyForm property={property} />
        </>
      )}
    </div>
  );
}
