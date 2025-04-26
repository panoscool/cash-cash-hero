import { getCurrentUser } from "@/lib/auth/current-user";
import { handleError } from "@/lib/utils/errors/handle-error";
import { unauthorizedError } from "@/lib/utils/errors/type-error";
import * as Services from "@/server/services/transaction";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

export async function GET(request: NextRequest) {
  const user = await getCurrentUser();
  const query = Object.fromEntries(request.nextUrl.searchParams);

  try {
    if (!user) {
      throw unauthorizedError();
    }

    const { group_id, period, type, view } = z
      .object({
        group_id: z.string(),
        period: z.string().optional(),
        type: z.enum(["income", "expense"]).optional().default("expense"),
        view: z.enum(["per_user", "per_day", "per_category", "per_type"]),
      })
      .parse(query);

    let data: unknown;

    switch (view) {
      case "per_user":
        data = await Services.getTotalAmountPerUserAndPeriod(group_id, period);
        break;
      case "per_day":
        data = await Services.getTotalAmountPerDayAndPeriod(group_id, period);
        break;
      case "per_category":
        data = await Services.getTotalAmountPerCategoryAndPeriod(group_id, {
          type,
          period,
        });
        break;
      case "per_type":
        data = await Services.getTotalAmountPerTypeAndPeriod(group_id, period);
        break;
      default:
        data = [];
        break;
    }

    return NextResponse.json(
      { data },
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    const { error } = handleError(err);
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
}
