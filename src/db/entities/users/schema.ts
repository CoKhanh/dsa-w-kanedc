import type { Db } from "mongodb";

export const usersSchema = {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "email", "password", "created_at", "updated_at"],
      properties: {
        name: { bsonType: "string", minLength: 1, maxLength: 100 },
        email: { bsonType: "string" },
        password: { bsonType: "string" },
        created_at: { bsonType: "date" },
        updated_at: { bsonType: "date" },
      },
    },
  },
};

export async function setupUsersCollection(db: Db): Promise<void> {
  const collections = await db.listCollections({ name: "users" }).toArray();
  if (collections.length === 0) {
    await db.createCollection("users", usersSchema);
  } else {
    await db.command({ collMod: "users", ...usersSchema });
  }
  const coll = db.collection("users");
  await coll.createIndex({ email: 1 }, { unique: true, name: "email_unique_index" });
}
