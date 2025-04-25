import { getCurrentUser } from "@/lib/auth/current-user";
import { parseQuery } from "@/lib/utils/query-params";
import { getSettlement, getSettlements } from "@/server/services/settlement";
import { NextResponse, type NextRequest } from "next/server";

export async function GET(request: NextRequest, props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const user = await getCurrentUser();

  try {
    const { period, year }: { period?: string; year?: string } = parseQuery(
      request.nextUrl.searchParams
    );

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!params.id || !(year || period)) {
      return NextResponse.json({ error: "Missing group_id, year or period" }, { status: 400 });
    }

    let settlements;
    if (year) {
      settlements = await getSettlements(user.id, params.id, year);
    } else if (period) {
      settlements = await getSettlement(user.id, params.id, period);
    }

    return NextResponse.json(
      { data: settlements },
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
