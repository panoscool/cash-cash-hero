import { getCurrentUser } from "@/lib/auth/current-user";
import { EntryType, TQuery } from "@/lib/types/common";
import { parseQuery } from "@/lib/utils/query-params";
import * as Services from "@/server/services/transaction";
import { NextResponse, type NextRequest } from "next/server";

type Params = {
  group_id: string;
  period?: string;
  type?: EntryType;
  view: string;
};

export async function GET(request: NextRequest) {
  const user = await getCurrentUser();

  try {
    const query: TQuery = parseQuery(request.nextUrl.searchParams);

    const { group_id, period, type = "expense", view } = query as Params;

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!group_id) {
      return NextResponse.json({ error: "Missing group_id" }, { status: 400 });
    }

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
  } catch (error) {
    console.error("Error fetching transactions:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
