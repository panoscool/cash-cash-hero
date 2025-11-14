import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/data/require-user";
import { handleError } from "@/lib/utils/errors/handle-error";
import { mapGroupForResponse } from "@/lib/utils/group";
import { getGroups } from "@/server/services/group";

export async function GET(request: NextRequest) {
  const query = Object.fromEntries(request.nextUrl.searchParams);

  try {
    const user = await requireUser();
    const { active } = z
      .object({
        active: z
          .union([z.literal("true"), z.literal("false"), z.undefined()])
          .transform((val) => (val === undefined ? undefined : val === "true")),
      })
      .parse(query);

    const groups = await getGroups(user.id, active);

    return NextResponse.json(
      { data: groups.map(mapGroupForResponse) },
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (err) {
    const { type, message, status } = handleError(err);
    return NextResponse.json({ type, error: message }, { status });
  }
}
