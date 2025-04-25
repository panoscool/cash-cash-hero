import { getCurrentUser } from "@/lib/auth/current-user";
import { getCategory } from "@/server/services/category";
import { NextResponse, type NextRequest } from "next/server";
import { mapCategoryForResponse } from "@/lib/utils/category";
import { unauthorizedError } from "@/lib/utils/errors/type-error";
import { handleError } from "@/lib/utils/errors/handle-error";

export async function GET(request: NextRequest, props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const user = await getCurrentUser();

  try {
    if (!user) {
      throw unauthorizedError("Unauthorized");
    }

    const group = await getCategory(user.id, params.id);

    return NextResponse.json(
      { data: mapCategoryForResponse(group) },
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    const { error } = handleError(err);
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
}
