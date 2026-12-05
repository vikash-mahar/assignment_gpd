import Link from "next/link";

const steps = [
  { n: "01", title: "Search your area", text: "Type a locality like Rajpur Road or Jakhan, or a place name you already know." },
  { n: "02", title: "Filter what matters", text: "Pick PG, Hostel or Flat and set the most you want to pay each month." },
  { n: "03", title: "Talk to the owner", text: "Open the listing, check the amenities and availability, and connect directly." },
];

const types = [
  { label: "PG", note: "Rooms with meals and housekeeping", href: "/properties?type=PG" },
  { label: "Hostel", note: "Budget-friendly shared stays", href: "/properties?type=Hostel" },
  { label: "Flat", note: "Your own space, 1RK to 2BHK", href: "/properties?type=Flat" },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-900 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-500/40 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
          <div className="flex flex-col justify-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-brand-200">Dehradun rentals · No brokerage</p>
            <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
              Find a place that feels like home, <span className="text-brand-200">without the middleman.</span>
            </h1>
            <p className="mt-5 max-w-md text-base text-brand-100">
              Browse PGs, hostels and flats across Dehradun and reach property owners directly.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/properties" className="btn bg-white text-brand-900 hover:bg-brand-50">
                Explore properties
              </Link>
              <Link href="/owner" className="btn border border-white/30 text-white hover:bg-white/10">
                I'm an owner (demo)
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=70"
              alt="Bright living room"
              className="col-span-2 h-48 w-full rounded-2xl object-cover sm:h-56"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=70"
              alt="Cosy bedroom"
              className="h-32 w-full rounded-2xl object-cover sm:h-40"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=70"
              alt="Modern apartment"
              className="h-32 w-full rounded-2xl object-cover sm:h-40"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-semibold">Browse by type</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {types.map((t) => (
            <Link
              key={t.label}
              href={t.href}
              className="group rounded-2xl border border-brand-100 bg-brand-50/60 p-6 transition hover:border-brand-200 hover:bg-brand-50"
            >
              <p className="font-display text-2xl font-semibold text-brand-900">{t.label}</p>
              <p className="mt-1 text-sm text-slate-600">{t.note}</p>
              <p className="mt-4 text-sm font-semibold text-brand-600 group-hover:underline">See {t.label} listings →</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-brand-50/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">How it works</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} className="rounded-2xl bg-white p-6 shadow-card">
                <span className="font-display text-3xl font-semibold text-brand-500">{s.n}</span>
                <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
