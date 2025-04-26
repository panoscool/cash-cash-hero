import { getCurrentUser } from "@/lib/auth/current-user";
import { mapCategoryForResponse } from "@/lib/utils/category";
import { handleError } from "@/lib/utils/errors/handle-error";
import { unauthorizedError } from "@/lib/utils/errors/type-error";
import { getCategory } from "@/server/services/category";
import { NextResponse, type NextRequest } from "next/server";

export async function GET(request: NextRequest, props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const user = await getCurrentUser();

  try {
    if (!user) {
      throw unauthorizedError();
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
