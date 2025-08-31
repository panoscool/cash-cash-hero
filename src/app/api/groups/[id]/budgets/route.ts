import { requireUser } from "@/lib/data/require-user";
import { handleError } from "@/lib/utils/errors/handle-error";
import * as BudgetService from "@/server/services/budget";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const query = Object.fromEntries(request.nextUrl.searchParams);

  try {
    const user = await requireUser();
    const { id } = params;
    const { year } = z.object({ year: z.string().regex(/^\d{4}$/) }).parse(query);

    const budgets = await BudgetService.listBudgets(user.id, id, year);

    return NextResponse.json(
      {
        data: budgets.map((b) => ({
          id: b._id,
          group_id: b.group_id,
          period: b.period,
          amount: b.amount,
          created_at: b.created_at.toISOString(),
          updated_at: b.updated_at?.toISOString(),
        })),
      },
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    const { type, message, status } = handleError(err);
    return NextResponse.json({ type, error: message }, { status });
  }
}
