import type { ObjectId } from "mongodb";
import type { CreateUserParams, FindUserParams, FindUsersParams, UpdateUserParams, User } from "./types";

export interface UserRepository {
  createUser(params: CreateUserParams): Promise<Omit<User, "password">>;
  findUser<T extends Partial<User> = Partial<User>>(params: FindUserParams): Promise<T | null>;
  findUsers<T extends Partial<User> = Partial<User>>(params: FindUsersParams): Promise<{ data: T[] }>;
  updateUserById(id: string | ObjectId, updates: UpdateUserParams): Promise<boolean>;
  deleteUserById(id: string | ObjectId): Promise<boolean>;
}
