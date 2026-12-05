import { ObjectId, type Filter, type WithId } from "mongodb";
import { getPropertiesCollection, type PropertyDoc } from "./mongodb";
import { PROPERTY_TYPES, type Property } from "./types";

export function serialize(doc: WithId<PropertyDoc>): Property {
  return {
    _id: doc._id.toString(),
    title: doc.title,
    locality: doc.locality,
    type: doc.type,
    rent: doc.rent,
    amenities: doc.amenities ?? [],
    available: doc.available,
    imageUrl: doc.imageUrl,
    description: doc.description,
    createdAt: doc.createdAt?.toISOString(),
    updatedAt: doc.updatedAt?.toISOString(),
  };
}

function escapeRegex(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export interface PropertyQuery {
  q?: string;
  type?: string;
  maxRent?: number;
}

/** Filters combine with AND: search AND type AND max rent. */
export async function listProperties(query: PropertyQuery = {}): Promise<Property[]> {
  const col = await getPropertiesCollection();
  const filter: Filter<PropertyDoc> = {};

  const q = query.q?.trim();
  if (q) {
    const rx = new RegExp(escapeRegex(q.slice(0, 60)), "i");
    filter.$or = [{ title: rx }, { locality: rx }];
  }
  if (query.type && (PROPERTY_TYPES as readonly string[]).includes(query.type)) {
    filter.type = query.type as PropertyDoc["type"];
  }
  if (typeof query.maxRent === "number" && Number.isFinite(query.maxRent) && query.maxRent > 0) {
    filter.rent = { $lte: query.maxRent };
  }

  const docs = await col.find(filter).sort({ createdAt: -1 }).toArray();
  return docs.map(serialize);
}

export async function getProperty(id: string): Promise<Property | null> {
  if (!ObjectId.isValid(id)) return null;
  const col = await getPropertiesCollection();
  const doc = await col.findOne({ _id: new ObjectId(id) });
  return doc ? serialize(doc) : null;
}
