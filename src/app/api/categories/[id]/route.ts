import { type NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/data/require-user";
import { mapCategoryForResponse } from "@/lib/utils/category";
import { handleError } from "@/lib/utils/errors/handle-error";
import { getCategory } from "@/server/services/category";

export async function GET(
  request: NextRequest,
  props: { params: Promise<{ id: string }> },
) {
  const params = await props.params;

  try {
    const user = await requireUser();
    const group = await getCategory(user.id, params.id);

    return NextResponse.json(
      { data: mapCategoryForResponse(group) },
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (err) {
    const { type, message, status } = handleError(err);
    return NextResponse.json({ type, error: message }, { status });
  }
}
