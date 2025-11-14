import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/data/require-user";
import { mapCategoryForResponse } from "@/lib/utils/category";
import { handleError } from "@/lib/utils/errors/handle-error";
import { getCategories } from "@/server/services/category";

export async function GET(request: NextRequest) {
  const query = Object.fromEntries(request.nextUrl.searchParams);

  try {
    const user = await requireUser();
    const { type } = z.object({ type: z.string().optional() }).parse(query);

    const categories = await getCategories(user.id, type);

    return NextResponse.json(
      { data: categories.map(mapCategoryForResponse) },
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (err) {
    const { type, message, status } = handleError(err);
    return NextResponse.json({ type, error: message }, { status });
  }
}
