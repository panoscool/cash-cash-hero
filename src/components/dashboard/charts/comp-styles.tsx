import { InfoOutlined } from "@mui/icons-material";
import { Box, Stack, Tooltip, Typography } from "@mui/material";

type Props = {
  title: string;
  subtitle: string;
  filters: string;
};

export function ChartTitle({ title, subtitle, filters }: Props) {
  return (
    <Stack direction="row" alignItems="center" gap={1}>
      <Typography color="text.secondary" fontWeight="bold">
        {title}
      </Typography>

      <Tooltip
        title={
          <Stack>
            <Typography gutterBottom variant="caption">
              {subtitle}
            </Typography>
            <Typography component="span" variant="caption">
              Applicable filters: {filters}
            </Typography>
          </Stack>
        }
      >
        <InfoOutlined fontSize="small" />
      </Tooltip>
    </Stack>
  );
}

export function ChartFilters({ children }: { children?: React.ReactNode }) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 1,
        mb: 2,
      }}
    >
      {children}
    </Box>
  );
}
