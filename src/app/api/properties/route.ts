import { NextResponse } from "next/server";
import { getPropertiesCollection } from "@/lib/mongodb";
import { listProperties, serialize } from "@/lib/properties";
import { validateProperty } from "@/lib/validation";

export const dynamic = "force-dynamic";

// GET /api/properties?q=rajpur&type=PG&maxRent=9000
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const maxRaw = searchParams.get("maxRent");
    const maxRent = maxRaw ? Number(maxRaw) : undefined;
    if (maxRaw && (!Number.isFinite(maxRent) || (maxRent as number) <= 0)) {
      return NextResponse.json({ error: "maxRent must be a positive number." }, { status: 400 });
    }
    const properties = await listProperties({
      q: searchParams.get("q") ?? undefined,
      type: searchParams.get("type") ?? undefined,
      maxRent,
    });
    return NextResponse.json({ properties });
  } catch (err) {
    console.error("GET /api/properties failed", err);
    return NextResponse.json({ error: "Could not load properties. Please try again." }, { status: 500 });
  }
}

// POST /api/properties
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const result = validateProperty(body);
  if (!result.ok) {
    return NextResponse.json({ error: "Validation failed.", errors: result.errors }, { status: 422 });
  }

  try {
    const col = await getPropertiesCollection();
    const now = new Date();
    const doc = { ...result.data, createdAt: now, updatedAt: now };
    const inserted = await col.insertOne(doc);
    return NextResponse.json(
      { property: serialize({ _id: inserted.insertedId, ...doc }) },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/properties failed", err);
    return NextResponse.json({ error: "Could not save the property." }, { status: 500 });
  }
}
