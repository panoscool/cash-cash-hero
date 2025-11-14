import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/data/require-user";
import { zOptionalEnumArray, zOptionalStringArray } from "@/lib/schema/common";
import { handleError } from "@/lib/utils/errors/handle-error";
import { parseQuery } from "@/lib/utils/query-params";
import { getTransactionsGrouped } from "@/server/services/transaction";

export async function GET(request: NextRequest) {
  const query = parseQuery(request.nextUrl.searchParams, {
    arrayFormat: "none",
  });

  try {
    const user = await requireUser();

    const { group_id, period, member, category, type } = z
      .object({
        group_id: z.string(),
        period: z.string().optional(),
        member: zOptionalStringArray(),
        category: zOptionalStringArray(),
        type: zOptionalEnumArray(["income", "expense"]),
      })
      .parse(query);

    const transactions = await getTransactionsGrouped(user.id, group_id, {
      period,
      member,
      type,
      category,
    });

    return NextResponse.json(
      { data: transactions },
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (err) {
    const { type, message, status } = handleError(err);
    return NextResponse.json({ type, error: message }, { status });
  }
}
