import { ENTRY_TYPES } from "@/constants";
import { z } from "zod";

const dateSchema = z
  .string()
  .refine((val) => /^\d{2}\/\d{2}\/\d{4}$/.test(val) || /^\d{4}-\d{2}-\d{2}$/.test(val), {
    error: "Date must be in dd/MM/yyyy or yyyy-MM-dd format",
  })
  .transform((val) => {
    // Check if the date is already in yyyy-MM-dd format
    if (/^\d{4}-\d{2}-\d{2}$/.test(val)) return val;

    // Transform 'dd/MM/yyyy' to 'yyyy-MM-dd'
    // return transformDateString(val, "fmt1");
    return val;
  });

export const TransactionSchema = z.object({
  id: z.string().optional(),
  date: dateSchema,
  user_id: z.string(),
  group_id: z.string().min(1, {
    error: "Group is required",
  }),
  category: z.object({
    name: z.string().min(1, {
      error: "Category is required",
    }),
    icon: z.string().optional(),
  }),
  type: z.enum(ENTRY_TYPES),
  amount: z
    .string()
    .min(1, "Amount is required")
    .transform((v) => Number(v))
    .refine((v) => !isNaN(v) && v > 0, {
      message: "Amount must be positive",
    }),
  currency: z.string().min(1, {
    error: "Currency is required",
  }),
  original_amount: z.string().optional(),
  original_currency: z.string().optional(),
  exchange_rate: z.number().optional(),
  description: z.string().optional(),
  expense_split: z
    .array(z.object({ user_id: z.string(), percentage: z.number() }))
    .optional()
    .nullable(),
  created_by: z.string().optional(),
  updated_by: z.string().optional(),
});

export type TransactionSchemaType = z.infer<typeof TransactionSchema>;
