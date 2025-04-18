import { getCurrentUser } from "@/lib/auth/current-user";
import { parseQuery } from "@/lib/utils/query-params";
import { getSettlements } from "@/server/services/settlement";
import { NextResponse, type NextRequest } from "next/server";

export async function GET(request: NextRequest, props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const user = await getCurrentUser();

  try {
    const { period }: { period?: string } = parseQuery(request.nextUrl.searchParams);

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!params.id) {
      return NextResponse.json({ error: "Missing group_id or year" }, { status: 400 });
    }

    const settlements = await getSettlements(params.id, period);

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
