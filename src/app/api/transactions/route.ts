import { requireUser } from "@/lib/data/require-user";
import { handleError } from "@/lib/utils/errors/handle-error";
import { parseSearchParams } from "@/lib/utils/query-params";
import { getTransactionsGrouped } from "@/server/services/transaction";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

export async function GET(request: NextRequest) {
  const query = parseSearchParams(request.nextUrl.searchParams);

  try {
    const user = await requireUser();

    const { group_id, period, member, type, category } = z
      .object({
        group_id: z.string(),
        period: z.string().optional(),
        member: z.string().array().optional(),
        category: z.string().array().optional(),
        type: z
          .union([z.enum(["income", "expense"]), z.array(z.enum(["income", "expense"]))])
          .optional(),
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
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    const { type, message, status } = handleError(err);
    return NextResponse.json({ type, error: message }, { status });
  }
}
