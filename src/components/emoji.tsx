"use client";

import { Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";

type TEmoji = {
  symbol: string;
  label?: string;
  sx?: SxProps<Theme>;
};

export function Emoji({ label, symbol, sx }: TEmoji) {
  return (
    <Typography
      sx={sx}
      role="img"
      component="span"
      fontSize={64}
      aria-label={label}
      aria-hidden={label ? "false" : "true"}
    >
      {symbol}
    </Typography>
  );
}
