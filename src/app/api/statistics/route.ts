import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/data/require-user";
import {
  DEFAULT_FROM,
  DEFAULT_PERIOD,
  DEFAULT_TO,
  PERIODS,
} from "@/lib/utils/date";
import { handleError } from "@/lib/utils/errors/handle-error";
import * as Services from "@/server/services/dashboard";

const CHART = [
  "multi_group",
  "amount_count",
  "average",
  "categories",
  "split_analysis",
  "user_group_total",
] as const;

export async function GET(request: NextRequest) {
  const query = Object.fromEntries(request.nextUrl.searchParams);

  try {
    const user = await requireUser();

    const { group_id, period, from, to, chart } = z
      .object({
        group_id: z.string(),
        from: z.string().optional().prefault(DEFAULT_FROM),
        to: z.string().optional().prefault(DEFAULT_TO),
        period: z.enum(PERIODS).optional().prefault(DEFAULT_PERIOD),
        chart: z.enum(CHART),
      })
      .parse(query);

    let data: unknown;

    switch (chart) {
      case "multi_group":
        data = await Services.getTransactionsForGroups(
          user.id,
          { from, to },
          period,
        );
        break;
      case "amount_count":
        data = await Services.getTransactionCountsPerPeriod(
          group_id,
          { from, to },
          period,
        );
        break;
      case "average":
        data = await Services.getTransactionsAverage(
          group_id,
          { from, to },
          period,
        );
        break;
      case "categories":
        data = await Services.getTotalAmountPerCategory(group_id, { from, to });
        break;
      case "split_analysis":
        data = await Services.getExpensesSplitAnalysis(group_id, { from, to });
        break;
      case "user_group_total":
        data = await Services.getTotalsPerUserAndGroup(user.id, group_id, {
          from,
          to,
        });
        break;
      default:
        data = [];
        break;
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
