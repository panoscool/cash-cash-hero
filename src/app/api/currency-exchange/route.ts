import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/data/require-user";
import { handleError } from "@/lib/utils/errors/handle-error";
import { cachedExchangeRates } from "@/server/services/currency-exchange";

export async function GET(request: NextRequest) {
  const query = Object.fromEntries(request.nextUrl.searchParams);

  try {
    await requireUser();

    const { fromCurrency, toCurrency } = z
      .object({ fromCurrency: z.string(), toCurrency: z.string() })
      .parse(query);

    const data = await cachedExchangeRates(fromCurrency, toCurrency);

    return NextResponse.json(
      { data },
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (err) {
    const { type, message, status } = handleError(err);
    return NextResponse.json({ type, error: message }, { status });
  }
}
