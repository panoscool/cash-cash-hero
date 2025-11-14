"use client";

import { DownloadRounded } from "@mui/icons-material";
import {
  Alert,
  Button,
  Card,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Stack,
  Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { enqueueSnackbar } from "notistack";
import { useMemo, useState } from "react";

type Exportable = "transactions" | "categories" | "groups";

const CardBox = styled(Card)(({ theme }) => ({
  paddingBlock: theme.spacing(4),
  paddingInline: theme.spacing(2),
  marginBottom: theme.spacing(2),
}));

const OPTIONS: { key: Exportable; label: string; description: string }[] = [
  {
    key: "transactions",
    label: "Transactions",
    description: "All your expenses and incomes with categories and splits.",
  },
  {
    key: "categories",
    label: "Categories",
    description: "Your personal categories.",
  },
  {
    key: "groups",
    label: "Groups",
    description: "Your groups, including members and basic settings.",
  },
];

export const ExportData = () => {
  const [selected, setSelected] = useState<Record<Exportable, boolean>>({
    transactions: true,
    categories: true,
    groups: true,
  });
  const [loading, setLoading] = useState(false);

  const hasSelection = useMemo(
    () => Object.values(selected).some(Boolean),
    [selected],
  );

  const toggle = (key: Exportable) => () =>
    setSelected((prev) => ({ ...prev, [key]: !prev[key] }));

  async function handleExport() {
    if (!hasSelection) return;
    setLoading(true);
    try {
      const types = (Object.keys(selected) as Exportable[])
        .filter((k) => selected[k])
        .join(",");

      // Call export API (to be implemented in a follow-up)
      const res = await fetch(`/api/export?types=${encodeURIComponent(types)}`);

      if (!res.ok) {
        const err: unknown = await res.json().catch(() => ({}));
        const message =
          typeof err === "object" && err !== null && "error" in err
            ? String((err as Record<string, unknown>).error)
            : undefined;
        throw new Error(message || "Failed to export data");
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const stamp = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `cash-cash-hero_export_${stamp}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);

      enqueueSnackbar("Export ready. Download started.", {
        variant: "success",
      });
    } catch (e) {
      const message = e instanceof Error ? e.message : "Failed to export";
      enqueueSnackbar(message, { variant: "error" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <CardBox variant="outlined">
      <Stack spacing={2}>
        <div>
          <Typography variant="h5" fontWeight="bold">
            Export Data
          </Typography>
          <Typography color="text.secondary">
            Select what you want to export and download a JSON file.
          </Typography>
        </div>

        <Alert severity="info">
          The export includes only the items you select below. You can re-import
          this data in the future when an import feature becomes available.
        </Alert>

        <FormGroup>
          {OPTIONS.map((opt) => (
            <FormControlLabel
              key={opt.key}
              sx={{ mb: 1 }}
              control={
                <Checkbox
                  checked={selected[opt.key]}
                  onChange={toggle(opt.key)}
                />
              }
              label={
                <Stack>
                  <Typography fontWeight={600}>{opt.label}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {opt.description}
                  </Typography>
                </Stack>
              }
            />
          ))}
        </FormGroup>

        <Stack direction="row" spacing={2}>
          <Button
            variant="contained"
            startIcon={<DownloadRounded />}
            disabled={!hasSelection}
            onClick={handleExport}
          >
            {loading ? "Preparing…" : "Export JSON"}
          </Button>
        </Stack>
      </Stack>
    </CardBox>
  );
};
