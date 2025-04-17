import { InfoOutlined } from "@mui/icons-material";
import { Stack, Tooltip, Typography } from "@mui/material";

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
