import { z } from "zod";

export const BudgetSchema = z.object({
  group_id: z.string().min(1, "Group is required"),
  period: z
    .string()
    .regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Invalid period. Use YYYY-MM"),
  amount: z.coerce.number().positive("Amount must be positive"),
});

export type BudgetSchemaType = z.infer<typeof BudgetSchema>;
export type BudgetFormType = z.input<typeof BudgetSchema>;
