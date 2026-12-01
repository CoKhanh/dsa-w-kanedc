import { NextRequest, NextResponse } from "next/server";
import { dbModels } from "@/db";
import { UserProjectionKey, UserQueryParams } from "@/db/entities/users/constants";

const ROUTE_PROJECTION_KEYS: string[] = [UserProjectionKey.IdOnly, UserProjectionKey.Profile];

const ID_REGEX = /^[a-f0-9]{24}$/i;

export async function GET(request: NextRequest): Promise<Response> {
  try {
    // TODO(auth): authenticate the caller and authorize USER:VIEW before
    // reading anything. Until then this route is PUBLIC — do not deploy it
    // where untrusted clients can reach it. When adding auth, also decide
    // which users the caller may see (e.g. only themselves or their org) and
    // apply that scope as a filter, not after the read.

    const { searchParams } = new URL(request.url);

    const projectionParam = searchParams.get(UserQueryParams.PROJECTION);
    if (!projectionParam) {
      return NextResponse.json({ error: "projection query param is required" }, { status: 400 });
    }
    if (!ROUTE_PROJECTION_KEYS.includes(projectionParam)) {
      return NextResponse.json({ error: "invalid projection query param" }, { status: 400 });
    }
    const projection = projectionParam as UserProjectionKey;

    const idsRaw = searchParams.get(UserQueryParams.IDS);
    let ids: string[] | undefined;
    if (idsRaw) {
      ids = idsRaw.split(",").map((id) => id.trim()).filter(Boolean);
      if (ids.some((id) => !ID_REGEX.test(id))) {
        return NextResponse.json({ error: "invalid ids query param" }, { status: 400 });
      }
      if (ids.length > 100) {
        return NextResponse.json({ error: "invalid ids query param" }, { status: 400 });
      }
      if (ids.length === 0) ids = undefined;
    }

    const emailRaw = searchParams.get(UserQueryParams.EMAIL);
    const email = emailRaw?.trim() ? emailRaw.trim() : undefined;

    if (!ids && !email) {
      return NextResponse.json({ error: "provide ids or email" }, { status: 400 });
    }

    const models = await dbModels();
    const { data } = await models.users.findUsers({
      ...(ids && { ids }),
      ...(email && { email }),
      projection,
    });

    return NextResponse.json({ data });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "internal server error" }, { status: 500 });
  }
}
