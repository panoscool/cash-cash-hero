import { getCurrentUser } from "@/lib/auth/current-user";
import { handleError } from "@/lib/utils/errors/handle-error";
import { unauthorizedError } from "@/lib/utils/errors/type-error";
import { cachedExchangeRates } from "@/server/services/currency-exchange";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

export async function GET(request: NextRequest) {
  try {
    const query = Object.fromEntries(request.nextUrl.searchParams);

    const { fromCurrency, toCurrency } = z
      .object({
        fromCurrency: z.string(),
        toCurrency: z.string(),
      })
      .parse(query);

    const user = await getCurrentUser();

    if (!user) {
      throw unauthorizedError("Unauthorized");
    }

    const data = await cachedExchangeRates(fromCurrency, toCurrency);

    return NextResponse.json(
      { data },
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    const { error } = handleError(err);
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
}
