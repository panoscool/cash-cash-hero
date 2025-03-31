import currenciesJSON from "./data/currencies.json";

const currenciesList: Record<string, string> = currenciesJSON;

export const CURRENCIES = Object.entries(currenciesList).map(([key, value]) => ({
  value: key,
  label: value,
}));

export const TRANSACTION_TYPES = ["expense", "income"] as const;
export const GROUP_TYPES = ["personal", "shared"] as const;

export const SETTINGS = [
  { value: "profile", label: "Profile" },
  { value: "groups", label: "Groups" },
  { value: "categories", label: "Categories" },
];
