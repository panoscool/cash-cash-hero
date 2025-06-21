import { InputSelect } from "@/components/form-fields/input-select";
import { EntryType } from "@/lib/types/common";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";
import { AddRounded } from "@mui/icons-material";
import { Box, Button, MenuItem, Stack, Typography } from "@mui/material";

type Props = {
  type: EntryType;
  setType: (value: EntryType) => void;
  setDialogOpen: (value: { id: string | null; form: string | null }) => void;
};

export function CategoriesHeader({ type, setType, setDialogOpen }: Props) {
  return (
    <Stack
      direction={{ xs: "column", md: "row" }}
      sx={{
        justifyContent: "space-between",
        xs: { alignItems: "flex-start" },
        md: { alignItems: "center" },
      }}
    >
      <div>
        <Typography variant="h5" fontWeight="bold">
          Categories
        </Typography>
        <Typography sx={{ mb: 2 }}>Manage your categories for expenses and income.</Typography>
      </div>

      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Box sx={{ marginRight: { xs: "auto" } }}>
          <InputSelect
            value={type}
            onChange={(e) => setType(e.target.value as EntryType)}
            sx={{ borderRadius: "12px" }}
          >
            {["expense", "income"].map((type) => (
              <MenuItem key={type} value={type}>
                {capitalizeFirstLetter(type)}
              </MenuItem>
            ))}
          </InputSelect>
        </Box>
        <Button
          variant="outlined"
          startIcon={<AddRounded />}
          onClick={() => setDialogOpen({ id: null, form: "category" })}
          sx={{ paddingBlock: "7px" }}
        >
          New
        </Button>
      </Box>
    </Stack>
  );
}
