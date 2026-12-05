import OwnerDashboard from "@/components/OwnerDashboard";

export const metadata = { title: "Owner dashboard (demo) | GharPadharo" };

export default function OwnerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <OwnerDashboard />
    </div>
  );
}
