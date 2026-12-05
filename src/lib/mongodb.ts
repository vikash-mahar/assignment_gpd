import { MongoClient, type Collection } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "gharpadharo";

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

function getClientPromise(): Promise<MongoClient> {
  if (!uri) {
    throw new Error("MONGODB_URI is not set. Copy .env.example to .env.local and add your connection string.");
  }
  // Reuse one connection across hot reloads and serverless invocations.
  if (!global._mongoClientPromise) {
    global._mongoClientPromise = new MongoClient(uri).connect();
  }
  return global._mongoClientPromise;
}

export interface PropertyDoc {
  title: string;
  locality: string;
  type: "PG" | "Hostel" | "Flat";
  rent: number;
  amenities: string[];
  available: boolean;
  imageUrl?: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

export async function getPropertiesCollection(): Promise<Collection<PropertyDoc>> {
  const client = await getClientPromise();
  return client.db(dbName).collection<PropertyDoc>("properties");
}
