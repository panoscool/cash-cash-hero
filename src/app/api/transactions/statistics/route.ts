import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/data/require-user";
import { zOptionalEnumArray, zOptionalStringArray } from "@/lib/schema/common";
import { handleError } from "@/lib/utils/errors/handle-error";
import { parseQuery } from "@/lib/utils/query-params";
import * as Services from "@/server/services/transaction";

export async function GET(request: NextRequest) {
  const query = parseQuery(request.nextUrl.searchParams, {
    arrayFormat: "none",
  });

  try {
    await requireUser();

    const { group_id, period, member, category, type, view } = z
      .object({
        group_id: z.string(),
        period: z.string().optional(),
        member: zOptionalStringArray(),
        category: zOptionalStringArray(),
        type: zOptionalEnumArray(["income", "expense"]).prefault(["expense"]),
        view: z.enum(["per_user", "per_day", "per_category", "per_type"]),
      })
      .parse(query);

    let data: unknown;

    switch (view) {
      case "per_user":
        data = await Services.getTotalAmountPerUserAndPeriod(group_id, {
          type,
          period,
          member,
          category,
        });
        break;
      case "per_day":
        data = await Services.getTotalAmountPerDayAndPeriod(group_id, {
          type,
          period,
          member,
          category,
        });
        break;
      case "per_category":
        data = await Services.getTotalAmountPerCategoryAndPeriod(group_id, {
          type,
          period,
          member,
          category,
        });
        break;
      case "per_type":
        data = await Services.getTotalAmountPerTypeAndPeriod(group_id, {
          type,
          period,
          member,
          category,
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
