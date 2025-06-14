import { GROUP_TYPES } from "@/constants";
import { type UseFormWatch } from "react-hook-form";
import { z } from "zod";

export const GroupFeaturesSchema = z
  .object({
    expenses: z.boolean().default(true),
    incomes: z.boolean().default(false),
    balance: z.boolean().default(false),
    budget: z.boolean().default(false),
  })
  .refine((data) => !data.balance || data.incomes, {
    message: "Balance cannot be enabled without incomes.",
    path: ["balance"],
  });

export const GroupSchema = z.object({
  name: z.string().min(3, { message: "Group name is required" }),
  type: z.enum(GROUP_TYPES),
  currency: z.string().min(1, { message: "Currency is required" }),
  description: z.string().optional(),
  active: z.boolean().default(true),
  features: GroupFeaturesSchema,
});

export const GroupMemberSchema = z.object({
  user_id: z.string().optional(),
  name: z.string().optional(),
  email: z.string().min(1, { message: "Email is required" }),
  expense_split_percentage: z
    .string()
    .min(0, { message: "Expense split percentage is required" })
    .max(100, { message: "Expense split percentage should be 0 - 100" }),
});

export const GroupMembersSchema = z.object({
  members: z.array(GroupMemberSchema).nonempty(),
});

export type GroupSchemaType = z.infer<typeof GroupSchema>;
export type GroupMemberSchemaType = z.infer<typeof GroupMemberSchema>;
export type GroupFeaturesSchemaType = z.infer<typeof GroupFeaturesSchema>;

type FormWatchType = Omit<GroupSchemaType, "features" | "active"> & {
  active?: boolean;
  features: Partial<GroupSchemaType["features"]>;
};

export type FeatureOptions = {
  description?: string;
  disabled: (watch: UseFormWatch<FormWatchType>) => boolean;
};

export const FEATURE_OPTIONS: Record<string, FeatureOptions> = {
  expenses: {
    disabled: () => true,
  },
  incomes: {
    disabled: () => false,
  },
  balance: {
    disabled: (watch) => !watch("features.incomes"),
    description: "Balance cannot be enabled without incomes.",
  },
  budget: {
    disabled: () => true,
    description: "This feature is coming soon!",
  },
};
