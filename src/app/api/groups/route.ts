import { requireUser } from "@/lib/data/require-user";
import { handleError } from "@/lib/utils/errors/handle-error";
import { mapGroupForResponse } from "@/lib/utils/group";
import { getGroups } from "@/server/services/group";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const user = await requireUser();
    const groups = await getGroups(user.id);

    return NextResponse.json(
      { data: groups.map(mapGroupForResponse) },
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    const { type, message, status } = handleError(err);
    return NextResponse.json({ type, error: message }, { status });
  }
}
