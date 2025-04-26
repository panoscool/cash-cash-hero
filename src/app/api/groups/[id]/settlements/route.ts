import { getCurrentUser } from "@/lib/auth/current-user";
import { handleError } from "@/lib/utils/errors/handle-error";
import { unauthorizedError } from "@/lib/utils/errors/type-error";
import { getSettlement, getSettlements } from "@/server/services/settlement";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

export async function GET(request: NextRequest, props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const user = await getCurrentUser();
  const query = Object.fromEntries(request.nextUrl.searchParams);

  try {
    if (!user) {
      throw unauthorizedError();
    }

    const { period, year } = z
      .object({
        period: z.string().optional(),
        year: z.string().optional(),
      })
      .refine((data) => data.period || data.year, {
        message: "Either 'period' or 'year' must be provided.",
      })
      .parse(query);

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
  } catch (err) {
    const { error } = handleError(err);
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
}
