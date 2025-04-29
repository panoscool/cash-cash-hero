import { requireUser } from "@/lib/data/require-user";
import { TGroup, TGroupExtended } from "@/lib/types/group";
import { handleError } from "@/lib/utils/errors/handle-error";
import { mapGroupForResponse } from "@/lib/utils/group";
import { getGroup, getGroupExtended } from "@/server/services/group";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

type Params = { id: string };

export async function GET(request: NextRequest, props: { params: Promise<Params> }) {
  const params = await props.params;
  const query = Object.fromEntries(request.nextUrl.searchParams);

  try {
    const user = await requireUser();
    const { extended } = z.object({ extended: z.string().optional() }).parse(query);

    let data: TGroup | TGroupExtended;
    if (extended) {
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
    const { type, message, status } = handleError(err);
    return NextResponse.json({ type, error: message }, { status });
  }
}
