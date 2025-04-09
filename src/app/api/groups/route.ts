import { getCurrentUser } from "@/lib/auth/current-user";
import { handleError } from "@/lib/utils/errors/handle-error";
import { unauthorizedError } from "@/lib/utils/errors/type-error";
import { mapGroupForResponse } from "@/lib/utils/mappers/group";
import { getGroups } from "@/server/services/group";
import { NextResponse } from "next/server";

export async function GET() {
  const user = await getCurrentUser();

  try {
    if (!user) {
      throw unauthorizedError("Unauthorized");
    }

    const groups = await getGroups(user.id);

    return NextResponse.json(
      { data: groups.map(mapGroupForResponse) },
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    const { error } = handleError(err);
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
}
