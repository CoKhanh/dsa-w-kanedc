import { Db, MongoClient } from "mongodb";
import { UserModel } from "./entities/users/model";

export function getModels(db: Db) {
  return {
    users: new UserModel(db),
  };
}

export async function connectDatabase({ uri }: { uri: string }) {
  if (!uri) {
    throw new Error("MongoDB connection URI is invalid!");
  }

  const dbName = process.env.MONGODB_DB_NAME;
  let client;

  try {
    client = new MongoClient(uri);
    console.log("Connecting to DSA Database");
    await client.connect();
    console.log("Successfully connected to DSA Database!");

    const db = client.db(dbName);
    return {
      client,
      db,
      models: getModels(db),
    };
  } catch (error) {
    console.error("Connection to DSA Database failed!", error);
    throw error;
  }
}

export const dbModels = async () => {
  const { MONGODB_URI } = process.env;

  if (!MONGODB_URI) {
    throw new Error("Missing MONGDB_URI in env!");
  }

  try {
    const connection = await connectDatabase({ uri: MONGODB_URI });
    return connection.models;
  } catch (error) {
    console.error("Failed to connect to database", error);
    throw error;
  }
};
