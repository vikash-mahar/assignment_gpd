import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getPropertiesCollection } from "@/lib/mongodb";
import { getProperty } from "@/lib/properties";
import { validateProperty } from "@/lib/validation";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

function badId() {
  return NextResponse.json({ error: "Invalid property id." }, { status: 400 });
}
function notFound() {
  return NextResponse.json({ error: "Property not found. It may have been deleted." }, { status: 404 });
}

export async function GET(_req: Request, { params }: Ctx) {
  const { id } = await params;
  if (!ObjectId.isValid(id)) return badId();
  try {
    const property = await getProperty(id);
    if (!property) return notFound();
    return NextResponse.json({ property });
  } catch (err) {
    console.error("GET /api/properties/[id] failed", err);
    return NextResponse.json({ error: "Could not load the property." }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: Ctx) {
  const { id } = await params;
  if (!ObjectId.isValid(id)) return badId();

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
    const { imageUrl, description, ...rest } = result.data;
    const set = { ...rest, imageUrl: imageUrl ?? "", description: description ?? "", updatedAt: new Date() };
    const updated = await col.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: set },
      { returnDocument: "after" }
    );
    if (!updated) return notFound();
    const property = await getProperty(id);
    return NextResponse.json({ property });
  } catch (err) {
    console.error("PUT /api/properties/[id] failed", err);
    return NextResponse.json({ error: "Could not update the property." }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { id } = await params;
  if (!ObjectId.isValid(id)) return badId();
  try {
    const col = await getPropertiesCollection();
    const res = await col.deleteOne({ _id: new ObjectId(id) });
    if (res.deletedCount === 0) return notFound();
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/properties/[id] failed", err);
    return NextResponse.json({ error: "Could not delete the property." }, { status: 500 });
  }
}
