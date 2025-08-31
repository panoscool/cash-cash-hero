import { z } from "zod";

export const BudgetSchema = z.object({
  group_id: z.string().min(1, "Group is required"),
  period: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Invalid period. Use YYYY-MM"),
  amount: z
    .string()
    .min(1, "Amount is required")
    .transform((v) => Number(v))
    .refine((v) => !isNaN(v) && v > 0, {
      message: "Amount must be positive",
    }),
});

export type BudgetSchemaType = z.infer<typeof BudgetSchema>;
export type BudgetFormType = z.input<typeof BudgetSchema>;
