import { getCurrentUser } from "@/lib/auth/current-user";
import { TQuery } from "@/lib/types/common";
import { parseQuery } from "@/lib/utils/query-params";
import { getTransactionsGrouped } from "@/server/services/transaction";
import { NextResponse, type NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    const query: TQuery = parseQuery(request.nextUrl.searchParams);

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!query.group_id) {
      return NextResponse.json({ error: "Missing group_id" }, { status: 400 });
    }

    const transactions = await getTransactionsGrouped(query.group_id, user.id, query);

    return NextResponse.json(
      { data: transactions },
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
