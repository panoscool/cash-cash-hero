import { GROUP_TYPES } from "@/constants";
import { type UseFormWatch } from "react-hook-form";
import { z } from "zod";

export const GroupFeaturesSchema = z
  .object({
    expenses: z.boolean().prefault(true),
    incomes: z.boolean().prefault(false),
    balance: z.boolean().prefault(false),
    budget: z.boolean().prefault(false),
  })
  .refine((data) => !data.balance || data.incomes, {
    path: ["balance"],
    error: "Balance cannot be enabled without incomes.",
  });

export const GroupSchema = z.object({
  name: z.string().min(3, {
    error: "Group name is required",
  }),
  type: z.enum(GROUP_TYPES),
  currency: z.string().min(1, {
    error: "Currency is required",
  }),
  description: z.string().optional(),
  active: z.boolean().prefault(true),
  features: GroupFeaturesSchema,
});

export const GroupMemberSchema = z.object({
  user_id: z.string().optional(),
  name: z.string().optional(),
  email: z.string().min(1, {
    error: "Email is required",
  }),
  expense_split_percentage: z
    .string()
    .min(0, {
      error: "Expense split percentage is required",
    })
    .max(100, {
      error: "Expense split percentage should be 0 - 100",
    }),
});

export const GroupMembersSchema = z.object({
  members: z.tuple([GroupMemberSchema], GroupMemberSchema),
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
