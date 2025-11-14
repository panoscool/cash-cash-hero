import type { IGroup } from "@/server/models/group";
import currenciesJSON from "./lib/data/currencies.json";

const currenciesList: Record<string, string> = currenciesJSON;

export const CURRENCIES = Object.entries(currenciesList).map(
  ([key, value]) => ({
    value: key,
    label: value,
  }),
);

export const DEFAULT_CATEGORIES = [
  { type: "expense", name: "transportation", icon: "🚘" },
  { type: "expense", name: "entertainment", icon: "🎭" },
  { type: "expense", name: "supermarket", icon: "🛒" },
  { type: "expense", name: "shopping", icon: "🛍️" },
  { type: "expense", name: "dining", icon: "🍽️" },
  { type: "expense", name: "water", icon: "💧" },
  { type: "expense", name: "electricity", icon: "⚡" },
  { type: "expense", name: "telecommunication", icon: "📞" },
  { type: "expense", name: "subscription", icon: "🔁" },
  { type: "expense", name: "household", icon: "🧼" },
  { type: "expense", name: "beauty", icon: "💅" },
  { type: "expense", name: "trips", icon: "🧳" },
  { type: "expense", name: "rent", icon: "🏠" },
  { type: "expense", name: "education", icon: "🎓" },
  { type: "expense", name: "health", icon: "🩺" },
  { type: "expense", name: "gift", icon: "🎁" },
  { type: "expense", name: "other", icon: "🔍" },

  // Income categories
  { type: "income", name: "freelance", icon: "🧑‍💻" },
  { type: "income", name: "rental income", icon: "🏠" },
  { type: "income", name: "gifts", icon: "🎁" },
  { type: "income", name: "cashback", icon: "💳" },
  { type: "income", name: "side hustle", icon: "🌙" },
  { type: "income", name: "other", icon: "📦" },
];

export const DEFAULT_GROUP: Partial<IGroup> = {
  name: "Personal",
  currency: "EUR",
  description: "Default personal group",
  type: "personal",
  active: true,
};

export const ENTRY_TYPES = ["expense", "income"] as const;
export const GROUP_TYPES = ["personal", "shared"] as const;

export const SETTINGS = [
  { value: "profile", label: "Profile" },
  { value: "groups", label: "Groups" },
  { value: "categories", label: "Categories" },
];

export const GROUP_FEATURES = ["expenses", "incomes", "balance"] as const;
