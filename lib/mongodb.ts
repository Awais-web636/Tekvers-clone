import { MongoClient, type Db } from "mongodb";

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
  var _mongoSchemaPromise: Promise<void> | undefined;
}

export function getMongoClient() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("Please define MONGODB_URI in .env.local");
  }

  if (!global._mongoClientPromise) {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 8000, connectTimeoutMS: 8000 });
    global._mongoClientPromise = client.connect().catch((error) => {
      global._mongoClientPromise = undefined; // allow retry after a failed connect
      throw error;
    });
  }
  return global._mongoClientPromise;
}

/**
 * MongoDB only creates a collection on first write, so `users` and
 * `password_resets` would not appear until someone signs up / resets a password.
 * Create every collection and its indexes up front (idempotent).
 */
async function ensureSchema(db: Db) {
  const existing = new Set((await db.listCollections({}, { nameOnly: true }).toArray()).map((c) => c.name));
  for (const name of ["contact_submissions", "users", "password_resets", "jira_automation"]) {
    if (!existing.has(name)) {
      try {
        await db.createCollection(name);
      } catch (error) {
        // 48 = NamespaceExists (created concurrently by another request)
        if ((error as { code?: number }).code !== 48) throw error;
      }
    }
  }

  await Promise.all([
    db.collection("users").createIndex({ email: 1 }, { unique: true, name: "email_unique" }),
    db.collection("password_resets").createIndex({ tokenHash: 1 }, { name: "tokenHash" }),
    db.collection("password_resets").createIndex({ userId: 1 }, { name: "userId" }),
    // Auto-delete reset tokens once they have expired.
    db.collection("password_resets").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0, name: "expiresAt_ttl" }),
    db.collection("contact_submissions").createIndex({ createdAt: -1 }, { name: "createdAt_desc" }),
    db.collection("jira_automation").createIndex({ createdAt: -1 }, { name: "createdAt_desc" }),
  ]);
}

/** Returns the app database with all collections/indexes guaranteed to exist. */
export async function getDb() {
  const client = await getMongoClient();
  const db = client.db(process.env.MONGODB_DB || "tekvers");
  if (!global._mongoSchemaPromise) {
    global._mongoSchemaPromise = ensureSchema(db).catch((error) => {
      global._mongoSchemaPromise = undefined;
      throw error;
    });
  }
  await global._mongoSchemaPromise;
  return db;
}
