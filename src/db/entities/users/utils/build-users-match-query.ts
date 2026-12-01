import type { Filter } from "mongodb";
import type { User } from "../types";
import type { UserMatchFilters } from "../types";
import { toObjectId } from "../../_shared/to-object-id";

export function buildUsersMatchQuery(filters: UserMatchFilters): Filter<User> {
  const { all, id, ids, email } = filters;

  if (all) return {};

  if (id && ids && ids.length > 0) {
    throw new Error("buildUsersMatchQuery: `id` and `ids` are mutually exclusive.");
  }

  const match: Filter<User> = {};
  if (id) match._id = { $eq: toObjectId(id) } as any;
  if (ids && ids.length > 0) match._id = { $in: ids.map(toObjectId) } as any;
  if (email?.trim()) match.email = email.trim().toLowerCase();

  if (Object.keys(match).length === 0) {
    throw new Error(
      `buildUsersMatchQuery: filter is not valid. Received: ${JSON.stringify(filters)}`
    );
  }
  return match;
}
