import { getCurrentUser } from "@/lib/auth/current-user";
import { handleError } from "@/lib/utils/errors/handle-error";
import { unauthorizedError } from "@/lib/utils/errors/type-error";
import { mapCategoryForResponse } from "@/lib/utils/mappers/category";
import { getCategories } from "@/server/services/category";
import { NextResponse, type NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    const query = Object.fromEntries(request.nextUrl.searchParams);

    if (!user) {
      throw unauthorizedError("Unauthorized");
    }

    const categories = await getCategories(user.id, query.type);

    return NextResponse.json(
      { data: categories.map(mapCategoryForResponse) },
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    const { error } = handleError(err);
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
}
