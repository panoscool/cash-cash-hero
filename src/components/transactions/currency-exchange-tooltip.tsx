import { Box, Typography } from "@mui/material";
import dayjs from "dayjs";
import type { FloatRateResponse } from "@/lib/types/common";

type Props = {
  originalCurrency?: string;
  exchangeRate: FloatRateResponse[string];
};

export const CurrencyExchangeTooltip = ({
  exchangeRate,
  originalCurrency,
}: Props) => {
  return (
    <Box>
      <Typography gutterBottom>
        The <strong>amount</strong> is calculated automatically using the latest
        exchange rate and is read-only. It reflects the converted value based on
        the original currency amount you entered.
      </Typography>
      {exchangeRate?.rate && (
        <Typography>
          Exchange rate: 1 {originalCurrency} = {exchangeRate?.rate?.toFixed(5)}{" "}
          {exchangeRate?.code} (as of{" "}
          {dayjs(exchangeRate?.date).format("DD MMMM YYYY")})
        </Typography>
      )}
    </Box>
  );
};
