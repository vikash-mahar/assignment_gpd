import { PROPERTY_TYPES, type PropertyType } from "./types";

export interface ValidProperty {
  title: string;
  locality: string;
  type: PropertyType;
  rent: number;
  amenities: string[];
  available: boolean;
  imageUrl?: string;
  description?: string;
}

export type ValidationResult =
  | { ok: true; data: ValidProperty }
  | { ok: false; errors: Record<string, string> };

function isHttpUrl(value: string): boolean {
  try {
    const u = new URL(value);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Server-side validation. Never trust the client: this runs on every create/update.
 * Returns field-level errors so the UI can show them next to the right input.
 */
export function validateProperty(body: unknown): ValidationResult {
  const errors: Record<string, string> = {};
  if (!body || typeof body !== "object") {
    return { ok: false, errors: { _form: "Request body must be a JSON object." } };
  }
  const b = body as Record<string, unknown>;

  const title = typeof b.title === "string" ? b.title.trim() : "";
  if (!title) errors.title = "Title is required.";
  else if (title.length > 80) errors.title = "Title must be 80 characters or fewer.";

  const locality = typeof b.locality === "string" ? b.locality.trim() : "";
  if (!locality) errors.locality = "Locality is required.";
  else if (locality.length > 60) errors.locality = "Locality must be 60 characters or fewer.";

  const type = b.type;
  if (typeof type !== "string" || !(PROPERTY_TYPES as readonly string[]).includes(type)) {
    errors.type = `Type must be one of: ${PROPERTY_TYPES.join(", ")}.`;
  }

  const rentNum = typeof b.rent === "string" && b.rent.trim() !== "" ? Number(b.rent) : b.rent;
  if (typeof rentNum !== "number" || !Number.isFinite(rentNum)) {
    errors.rent = "Monthly rent is required and must be a number.";
  } else if (rentNum <= 0) {
    errors.rent = "Monthly rent must be greater than zero.";
  } else if (rentNum > 10_000_000) {
    errors.rent = "Monthly rent looks unrealistically high.";
  }

  let amenities: string[] = [];
  if (b.amenities !== undefined) {
    if (!Array.isArray(b.amenities) || b.amenities.some((a) => typeof a !== "string")) {
      errors.amenities = "Amenities must be a list of text values.";
    } else {
      amenities = Array.from(
        new Set((b.amenities as string[]).map((a) => a.trim()).filter(Boolean))
      ).slice(0, 20);
    }
  }

  if (b.available !== undefined && typeof b.available !== "boolean") {
    errors.available = "Availability must be true or false.";
  }

  let imageUrl: string | undefined;
  if (typeof b.imageUrl === "string" && b.imageUrl.trim() !== "") {
    if (!isHttpUrl(b.imageUrl.trim())) errors.imageUrl = "Image URL must start with http:// or https://";
    else imageUrl = b.imageUrl.trim();
  }

  let description: string | undefined;
  if (typeof b.description === "string" && b.description.trim() !== "") {
    if (b.description.length > 600) errors.description = "Description must be 600 characters or fewer.";
    else description = b.description.trim();
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      title,
      locality,
      type: type as PropertyType,
      rent: rentNum as number,
      amenities,
      available: b.available === undefined ? true : (b.available as boolean),
      imageUrl,
      description,
    },
  };
}
