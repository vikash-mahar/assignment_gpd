import PropertyForm from "@/components/PropertyForm";

export const metadata = { title: "Add property (demo) | GharPadharo" };

export default function NewPropertyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
        Demo only
      </span>
      <h1 className="mb-6 mt-3 font-display text-3xl font-semibold">Add a property</h1>
      <PropertyForm />
    </div>
  );
}
