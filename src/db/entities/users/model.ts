import type { Db, MongoServerError } from "mongodb";
import { ObjectId } from "mongodb";
import { USERS } from "./constants";
import type { User } from "./types";
import type { CreateUserParams, FindUserParams, FindUsersParams, UpdateUserParams } from "./types";
import { UserEmailConflictError } from "./errors";
import { buildUsersMatchQuery } from "./utils/build-users-match-query";
import { hashPassword, verifyPassword } from "./utils/hash-password";
import { USER_PROJECTION } from "./constants";
import { resolveProjection } from "../_shared/resolve-projection";
import { toObjectId } from "../_shared/to-object-id";

export class UserModel {
  constructor(private db: Db) {}

  private collection() {
    return this.db.collection<User>(USERS);
  }

  async createUser(params: CreateUserParams): Promise<Omit<User, "password">> {
    const email = params.email.trim().toLowerCase();
    const password = await hashPassword(params.password);
    const now = new Date();
    const doc: User = {
      _id: new ObjectId(),
      name: params.name,
      email,
      password,
      created_at: now,
      updated_at: now,
    };
    try {
      await this.collection().insertOne(doc);
    } catch (error) {
      if (error instanceof Error && (error as { code?: number }).code === 11000) {
        throw new UserEmailConflictError(email);
      }
      throw error;
    }
    const { password: _pw, ...rest } = doc;
    return rest;
  }

  async findUser<T extends Partial<User> = Partial<User>>(params: FindUserParams): Promise<T | null> {
    if ("all" in params && params.all) {
      throw new Error("findUser: `all` is not valid on a point lookup");
    }
    const projection = resolveProjection({
      methodName: "findUser",
      registry: USER_PROJECTION,
      projection: params.projection,
    });
    const query = buildUsersMatchQuery(params);
    const result = await this.collection().findOne(query, { projection });
    return (result as T) ?? null;
  }

  async findUsers<T extends Partial<User> = Partial<User>>(params: FindUsersParams): Promise<{ data: T[] }> {
    const projection = resolveProjection({
      methodName: "findUsers",
      registry: USER_PROJECTION,
      projection: params.projection,
    });
    const query = buildUsersMatchQuery(params);
    const cursor = this.collection().find(query, { projection }).sort({ created_at: -1, _id: -1 });
    const data = (await cursor.toArray()) as T[];
    return { data };
  }

  async updateUserById(id: string | ObjectId, updates: UpdateUserParams): Promise<boolean> {
    const cleaned: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(updates)) {
      if (v !== undefined) cleaned[k] = v;
    }
    if (Object.keys(cleaned).length === 0) {
      throw new Error("updateUserById: no updates provided");
    }
    if (cleaned.email) cleaned.email = String(cleaned.email).trim().toLowerCase();
    if (cleaned.password) cleaned.password = await hashPassword(String(cleaned.password));
    try {
      const res = await this.collection().updateOne(
        { _id: toObjectId(id) },
        { $set: { ...cleaned, updated_at: new Date() } }
      );
      return res.matchedCount > 0;
    } catch (error) {
      if (error instanceof Error && (error as { code?: number }).code === 11000) {
        throw new UserEmailConflictError(String(cleaned.email));
      }
      throw error;
    }
  }

  async deleteUserById(id: string | ObjectId): Promise<boolean> {
    const res = await this.collection().deleteOne({ _id: toObjectId(id) });
    return res.deletedCount > 0;
  }
}
