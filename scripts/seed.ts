/**
 * Seeds the database with fictional Dehradun listings.
 * Usage: npm run seed   (reads MONGODB_URI / MONGODB_DB from .env.local)
 * Safe to re-run: it clears the collection first so you always get the same 8 listings.
 */
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { MongoClient } from "mongodb";

function loadEnvFile(file: string) {
  const path = resolve(process.cwd(), file);
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}
loadEnvFile(".env.local");
loadEnvFile(".env");

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=70`;

const listings = [
  {
    title: "Cedar Stay",
    locality: "Rajpur Road",
    type: "PG",
    rent: 8000,
    amenities: ["WiFi", "Meals", "Laundry", "Power Backup"],
    available: true,
    imageUrl: img("photo-1555854877-bab0e564b8d5"),
    description: "A calm, well-kept PG a short walk from the cafes of Rajpur Road. Home-style meals twice a day.",
  },
  {
    title: "Oak Studio",
    locality: "Jakhan",
    type: "Flat",
    rent: 10500,
    amenities: ["WiFi", "Furnished", "Geyser", "Parking"],
    available: true,
    imageUrl: img("photo-1502672260266-1c1ef2d93688"),
    description: "Bright 1RK studio with a balcony facing the hills. Suited to a working professional or a couple.",
  },
  {
    title: "Hillview Rooms",
    locality: "IT Park",
    type: "PG",
    rent: 7500,
    amenities: ["WiFi", "AC", "Housekeeping"],
    available: false,
    imageUrl: img("photo-1522708323590-d24dbb6b0267"),
    description: "Double-sharing rooms close to IT Park. Currently full; check back soon.",
  },
  {
    title: "Doon Scholars Hostel",
    locality: "Ballupur",
    type: "Hostel",
    rent: 5500,
    amenities: ["WiFi", "Meals", "CCTV", "Power Backup"],
    available: true,
    imageUrl: img("photo-1555854877-bab0e564b8d5"),
    description: "Quiet study-friendly hostel for students, with a reading hall and 24x7 security.",
  },
  {
    title: "Pine Court 2BHK",
    locality: "Sahastradhara Road",
    type: "Flat",
    rent: 16500,
    amenities: ["Parking", "Geyser", "Power Backup", "Furnished"],
    available: true,
    imageUrl: img("photo-1560448204-e02f11c3d0e2"),
    description: "Spacious semi-furnished 2BHK in a gated society. Good fit for a small family.",
  },
  {
    title: "Maple Nest",
    locality: "Clement Town",
    type: "PG",
    rent: 6500,
    amenities: ["WiFi", "Meals", "Laundry"],
    available: true,
    imageUrl: img("photo-1505693416388-ac5ce068fe85"),
    description: "Friendly PG for women, close to the Clement Town market and bus stop.",
  },
  {
    title: "Mussoorie View Hostel",
    locality: "Rajpur Road",
    type: "Hostel",
    rent: 6000,
    amenities: ["WiFi", "Geyser", "CCTV"],
    available: true,
    imageUrl: img("photo-1520277739336-7bf67edfa768"),
    description: "Budget bunk-style rooms for short or long stays, with a shared common lounge.",
  },
  {
    title: "Rosewood 1BHK",
    locality: "Dalanwala",
    type: "Flat",
    rent: 13000,
    amenities: ["WiFi", "AC", "Parking", "Furnished"],
    available: true,
    imageUrl: img("photo-1484154218962-a197022b5858"),
    description: "Modern 1BHK in a leafy lane of Dalanwala with a fully fitted kitchen.",
  },
];

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("MONGODB_URI is missing. Create .env.local from .env.example first.");
    process.exit(1);
  }
  const client = new MongoClient(uri);
  await client.connect();
  const col = client.db(process.env.MONGODB_DB || "gharpadharo").collection("properties");
  await col.deleteMany({});
  const now = new Date();
  await col.insertMany(
    listings.map((l, i) => ({ ...l, createdAt: new Date(now.getTime() - i * 1000), updatedAt: now }))
  );
  console.log(`Seeded ${listings.length} properties.`);
  await client.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
