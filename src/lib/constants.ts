import currenciesJSON from "./data/currencies.json";

const currenciesList: Record<string, string> = currenciesJSON;

export const CURRENCIES = Object.entries(currenciesList).map(([key, value]) => ({
  value: key,
  label: value,
}));

export const DEFAULT_CATEGORIES = [
  { name: "transportation", icon: "🚘" },
  { name: "entertainment", icon: "🎭" },
  { name: "supermarket", icon: "🛒" },
  { name: "shopping", icon: "🛍️" },
  { name: "dining", icon: "🍽️" },
  { name: "water", icon: "💧" },
  { name: "electricity", icon: "⚡" },
  { name: "telecommunication", icon: "📞" },
  { name: "subscription", icon: "🔁" },
  { name: "household", icon: "🧼" },
  { name: "beauty", icon: "💅" },
  { name: "trips", icon: "🧳" },
  { name: "rent", icon: "🏠" },
  { name: "education", icon: "🎓" },
  { name: "health", icon: "🩺" },
  { name: "gift", icon: "🎁" },
  { name: "other", icon: "🔍" },
];

export const DEFAULT_GROUP = {
  name: "Personal",
  currency: "EUR",
  description: "Default personal group",
  type: "personal",
  is_active: true,
};

export const TRANSACTION_TYPES = ["expense", "income"] as const;
export const GROUP_TYPES = ["personal", "shared"] as const;

export const SETTINGS = [
  { value: "profile", label: "Profile" },
  { value: "groups", label: "Groups" },
  { value: "categories", label: "Categories" },
];
