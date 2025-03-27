import currenciesJSON from "./data/currencies.json";

const currenciesList: Record<string, string> = currenciesJSON;

export const CURRENCIES = Object.keys(currenciesList).map((key) => ({
  value: key,
  label: currenciesList[key],
}));

export const TRANSACTION_TYPES = ["expense", "income"] as const;
export const GROUP_TYPES = ["personal", "shared"] as const;

export const SETTINGS = [
  { value: "profile", label: "Profile" },
  { value: "groups", label: "Groups" },
  { value: "categories", label: "Categories" },
];

export const IMAGE_WIDTH = 320;
export const IMAGE_HEIGHT = 320;
export const IMAGE_RATIO = IMAGE_WIDTH / IMAGE_HEIGHT;
