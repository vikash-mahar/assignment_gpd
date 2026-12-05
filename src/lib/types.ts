export const PROPERTY_TYPES = ["PG", "Hostel", "Flat"] as const;
export type PropertyType = (typeof PROPERTY_TYPES)[number];

export interface Property {
  _id: string;
  title: string;
  locality: string;
  type: PropertyType;
  rent: number;
  amenities: string[];
  available: boolean;
  imageUrl?: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type PropertyInput = Omit<Property, "_id" | "createdAt" | "updatedAt">;

export const COMMON_AMENITIES = [
  "WiFi",
  "Meals",
  "AC",
  "Power Backup",
  "Laundry",
  "Parking",
  "Geyser",
  "Housekeeping",
  "CCTV",
  "Furnished",
];
