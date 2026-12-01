import type { ObjectId } from "mongodb";
import type { UserProjectionKey } from "./constants";

export type User = {
  _id: ObjectId;
  name: string;
  email: string;
  password: string;
  created_at: Date;
  updated_at: Date;
};

export type UserBaseFilters = {
  email?: string;
};

export type FindUserFilters = UserBaseFilters & { id?: string | ObjectId };

export type FindUsersFilters = UserBaseFilters & {
  ids?: (string | ObjectId)[];
  all?: boolean;
};

export type UserMatchFilters = FindUserFilters & FindUsersFilters;

export type FindUserParams = FindUserFilters & { projection: UserProjectionKey };
export type FindUsersParams = FindUsersFilters & { projection: UserProjectionKey };

export type CreateUserParams = { name: string; email: string; password: string };
export type UpdateUserParams = Partial<CreateUserParams>;
