import { requireUser } from "@/lib/data/require-user";
import { mapBudgetForResponse } from "@/lib/utils/budget";
import { handleError } from "@/lib/utils/errors/handle-error";
import * as BudgetService from "@/server/services/budget";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

export async function GET(request: NextRequest, ctx: RouteContext<"/api/groups/[id]/budgets">) {
  const params = await ctx.params;
  const query = Object.fromEntries(request.nextUrl.searchParams);

  try {
    const user = await requireUser();
    const { year } = z
      .object({ year: z.string().optional().prefault(new Date().getFullYear().toString()) })
      .parse(query);

    const budgets = await BudgetService.getBudgets(user.id, params.id, year);

    return NextResponse.json(
      {
        data: budgets.map(mapBudgetForResponse),
      },
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    const { type, message, status } = handleError(err);
    return NextResponse.json({ type, error: message }, { status });
  }
}
