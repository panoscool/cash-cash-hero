import { getCurrentUser } from "@/lib/auth/current-user";
import { TQuery } from "@/lib/types/common";
import { TGroup, TGroupExtended } from "@/lib/types/group";
import { handleError } from "@/lib/utils/errors/handle-error";
import { unauthorizedError } from "@/lib/utils/errors/type-error";
import { mapGroupForResponse } from "@/lib/utils/group";
import { parseQuery } from "@/lib/utils/query-params";
import { getGroup, getGroupExtended } from "@/server/services/group";
import { NextResponse, type NextRequest } from "next/server";

type Params = { id: string };

export async function GET(request: NextRequest, props: { params: Promise<Params> }) {
  const params = await props.params;
  const user = await getCurrentUser();
  const query: TQuery = parseQuery(request.nextUrl.searchParams);

  try {
    if (!user) {
      throw unauthorizedError("Unauthorized");
    }

    let data: TGroup | TGroupExtended;
    if (query.extended) {
      data = await getGroupExtended(user.id, params.id);
    } else {
      const group = await getGroup(user.id, params.id);
      data = mapGroupForResponse(group);
    }

    return NextResponse.json(
      { data: data },
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    const { error } = handleError(err);
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
}
