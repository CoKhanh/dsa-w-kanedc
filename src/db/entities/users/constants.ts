export const USERS = "users";

export enum UserQueryParams {
  IDS = "ids",
  EMAIL = "email",
  PROJECTION = "projection",
}


export enum UserProjectionKey {
  IdOnly = "IdOnly",
  Profile = "Profile",
  Credentials = "Credentials",
}

export const USER_PROJECTION = {
  [UserProjectionKey.IdOnly]: { _id: 1 },
  [UserProjectionKey.Profile]: { _id: 1, name: 1, email: 1, created_at: 1, updated_at: 1 },
  [UserProjectionKey.Credentials]: { _id: 1, email: 1, password: 1 },
} as const satisfies Record<UserProjectionKey, Record<string, 1>>;
