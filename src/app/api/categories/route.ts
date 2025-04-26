import { getCurrentUser } from "@/lib/auth/current-user";
import { mapCategoryForResponse } from "@/lib/utils/category";
import { handleError } from "@/lib/utils/errors/handle-error";
import { unauthorizedError } from "@/lib/utils/errors/type-error";
import { getCategories } from "@/server/services/category";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

export async function GET(request: NextRequest) {
  const user = await getCurrentUser();
  const query = Object.fromEntries(request.nextUrl.searchParams);

  try {
    if (!user) {
      throw unauthorizedError();
    }

    const { type } = z.object({ type: z.string().optional() }).parse(query);

    const categories = await getCategories(user.id, type);

    return NextResponse.json(
      { data: categories.map(mapCategoryForResponse) },
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    const { error } = handleError(err);
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
}
