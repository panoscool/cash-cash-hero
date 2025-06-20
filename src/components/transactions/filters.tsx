"use client";

import { ENTRY_TYPES } from "@/constants";
import { useQs } from "@/hooks/use-qs";
import { TCategory } from "@/lib/types/category";
import { TGroup, TGroupExtended } from "@/lib/types/group";
import { getGroupedCategories, sortedCategories } from "@/lib/utils/category";
import { isGroupExtended } from "@/lib/utils/group";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";
import { FilterListRounded, SearchRounded } from "@mui/icons-material";
import { Drawer } from "@mui/material";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import InputAdornment from "@mui/material/InputAdornment";
import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import dayjs from "dayjs";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Emoji } from "../emoji";
import { InputDate } from "../form-fields/input-date";
import { InputField } from "../form-fields/input-field";

const DrawerContent = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  padding: theme.spacing(3),
  width: 344,
  height: "100%",

  "@media (max-width: 600px)": {
    width: "100%",
    padding: theme.spacing(2),
  },
}));

type Props = {
  group: TGroup | TGroupExtended | null;
  categories: TCategory[];
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
};

type Filter = {
  period: string;
  member: string[];
  type: string[];
  category: string[];
};

const isArray = (value: unknown): value is string[] => Array.isArray(value);
const isString = (value: unknown): value is string => typeof value === "string";

export function TransactionsFilters({ group, categories, search, setSearch }: Props) {
  const router = useRouter();
  const { query, qs } = useQs();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [filters, setFilters] = useState<Filter>({
    period: isString(query.period) ? query.period : dayjs().format("YYYY-MM"),
    member: isArray(query.member) ? query.member : [],
    type: isArray(query.type) ? query.type : [],
    category: isArray(query.category) ? query.category : [],
  });

  const onFiltersChange = (key: keyof Filter, value: string) => {
    const newFilters = { ...filters };

    if (key === "period") {
      newFilters[key] = value;
    }

    if (key !== "period") {
      const newArray = newFilters[key];

      if (newArray.includes(value)) {
        newFilters[key] = newArray.filter((v) => v !== value);
      } else {
        newFilters[key] = [...newArray, value];
      }
    }

    setFilters(newFilters);
  };

  const onFiltersApply = () => {
    router.push(
      qs({
        period: filters.period,
        member: filters.member,
        type: filters.type,
        category: filters.category,
      })
    );
    setIsDrawerOpen(false);
  };

  const groupedCategories = getGroupedCategories(categories);
  const shouldShowMembers = group?.type === "shared" && isGroupExtended(group);
  const shouldShowTypes = group?.features?.incomes && group?.features?.expenses;

  return (
    <Box mt={3} mb={2}>
      <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
        <InputField
          type="search"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ maxWidth: 240 }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRounded />
                </InputAdornment>
              ),
            },
          }}
        />

        <Button
          variant="outlined"
          startIcon={<FilterListRounded />}
          onClick={() => setIsDrawerOpen(true)}
        >
          Filters
        </Button>
      </Box>

      <Drawer anchor="right" open={isDrawerOpen} onClose={() => setIsDrawerOpen(false)}>
        <DrawerContent>
          <Typography variant="h6" fontWeight="bold" pb={2}>
            Filters
          </Typography>

          <Box sx={{ overflowY: "auto", overflowX: "hidden", flex: 1, mb: 3 }}>
            <Typography pb={1}>Period</Typography>
            <InputDate
              openTo="month"
              yearsOrder="desc"
              maxDate={dayjs()}
              views={["year", "month"]}
              value={dayjs(filters.period)}
              onChange={(date) => onFiltersChange("period", dayjs(date).format("YYYY-MM"))}
            />

            {shouldShowMembers && (
              <>
                <Typography pt={3}>Members</Typography>
                <FormGroup>
                  {group?.members?.map((member) => (
                    <FormControlLabel
                      key={`member-${member.user_id}`}
                      control={<Checkbox />}
                      checked={filters.member.includes(member.user_id)}
                      onChange={() => onFiltersChange("member", member.user_id)}
                      label={capitalizeFirstLetter(member?.name)}
                    />
                  ))}
                </FormGroup>
              </>
            )}

            {shouldShowTypes && (
              <>
                <Typography pt={shouldShowMembers ? 2 : 3}>Type</Typography>
                <FormGroup>
                  {ENTRY_TYPES.map((type) => (
                    <FormControlLabel
                      key={`type-${type}`}
                      control={<Checkbox />}
                      checked={filters.type.includes(type)}
                      onChange={() => onFiltersChange("type", type)}
                      label={capitalizeFirstLetter(type)}
                    />
                  ))}
                </FormGroup>
              </>
            )}

            <Typography pt={shouldShowTypes ? 2 : 3}>Categories</Typography>
            <FormGroup>
              {ENTRY_TYPES.map((type) => {
                return sortedCategories(groupedCategories[type])?.map((category) => (
                  <FormControlLabel
                    key={`category-${category.id}`}
                    control={<Checkbox />}
                    checked={filters.category.includes(category.name)}
                    onChange={() => onFiltersChange("category", category.name)}
                    label={
                      <Box component="span" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Emoji symbol={category.icon} sx={{ fontSize: 20 }} />
                        <span>{capitalizeFirstLetter(category.name)}</span>
                      </Box>
                    }
                  />
                ));
              })}
            </FormGroup>
          </Box>

          <Button fullWidth variant="contained" onClick={onFiltersApply}>
            Apply
          </Button>
        </DrawerContent>
      </Drawer>
    </Box>
  );
}
