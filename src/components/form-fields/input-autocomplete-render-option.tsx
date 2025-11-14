import { Box, Typography } from "@mui/material";
import { Emoji } from "@/components/emoji";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";

type OptionProps = { key?: string; value: string; label: string };

export function RenderCurrency({ option }: { option: OptionProps }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
      }}
    >
      <Typography>{option.value}</Typography>
      <Typography variant="caption">{option.label}</Typography>
    </Box>
  );
}

export function RenderCategory({ option }: { option: OptionProps }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      <Emoji symbol={option.key!} sx={{ fontSize: 24 }} />
      <Typography>{capitalizeFirstLetter(option.label)}</Typography>
    </Box>
  );
}

export function RenderGroup({ option }: { option: OptionProps }) {
  return <Typography>{capitalizeFirstLetter(option.label)}</Typography>;
}
