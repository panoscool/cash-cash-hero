import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/data/require-user";
import type { TBudget } from "@/lib/types/budget";
import { handleError } from "@/lib/utils/errors/handle-error";
import { getBudget, getBudgets } from "@/server/services/budget";

export async function GET(
  request: NextRequest,
  ctx: RouteContext<"/api/groups/[id]/budgets">,
) {
  const params = await ctx.params;
  const query = Object.fromEntries(request.nextUrl.searchParams);

  try {
    const user = await requireUser();

    const { period, year } = z
      .object({
        period: z.string().optional(),
        year: z.string().optional(),
      })
      .refine((data) => data.period || data.year, {
        error: "Either 'period' or 'year' must be provided.",
      })
      .parse(query);

    let data: TBudget | TBudget[] = [];
    if (year) {
      data = await getBudgets(user.id, params.id, year);
    } else if (period) {
      data = await getBudget(user.id, params.id, period);
    }

    return NextResponse.json(
      { data },
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (err) {
    const { type, message, status } = handleError(err);
    return NextResponse.json({ type, error: message }, { status });
  }
}
