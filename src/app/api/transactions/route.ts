import { getCurrentUser } from "@/lib/auth/current-user";
import { handleError } from "@/lib/utils/errors/handle-error";
import { unauthorizedError } from "@/lib/utils/errors/type-error";
import { getTransactionsGrouped } from "@/server/services/transaction";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

export async function GET(request: NextRequest) {
  const user = await getCurrentUser();
  const query = Object.fromEntries(request.nextUrl.searchParams);

  try {
    if (!user) {
      throw unauthorizedError();
    }

    const { group_id } = z.object({ group_id: z.string() }).parse(query);

    const transactions = await getTransactionsGrouped(user.id, group_id, query);

    return NextResponse.json(
      { data: transactions },
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    const { error } = handleError(err);
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
}
