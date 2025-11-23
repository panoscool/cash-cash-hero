import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/data/require-user";
import type { TSettlementExtended } from "@/lib/types/settlements";
import { handleError } from "@/lib/utils/errors/handle-error";
import { getSettlement, getSettlements } from "@/server/services/settlement";

export async function GET(
  request: NextRequest,
  ctx: RouteContext<"/api/groups/[id]/settlements">,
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

    let data: TSettlementExtended[] = [];
    if (year) {
      data = await getSettlements(user.id, params.id, year);
    } else if (period) {
      data = await getSettlement(user.id, params.id, period);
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
