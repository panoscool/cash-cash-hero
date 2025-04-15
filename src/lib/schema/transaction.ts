import { TRANSACTION_TYPES } from "@/lib/constants";
import { z } from "zod";

const dateSchema = z
  .string()
  .refine((val) => /^\d{2}\/\d{2}\/\d{4}$/.test(val) || /^\d{4}-\d{2}-\d{2}$/.test(val), {
    message: "Date must be in dd/MM/yyyy or yyyy-MM-dd format",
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
  group_id: z.string().min(1, { message: "Group is required" }),
  category: z.object({
    name: z.string().min(1, { message: "Category is required" }),
    icon: z.string().optional(),
  }),
  type: z.enum(TRANSACTION_TYPES),
  amount: z.string().min(1, { message: "Amount is required" }),
  currency: z.string().min(1, { message: "Currency is required" }),
  original_amount: z.string().optional(),
  original_currency: z.string().optional(),
  exchange_rate: z.string().optional(),
  description: z.string().optional(),
  expense_split: z
    .array(z.object({ user_id: z.string(), percentage: z.number() }))
    .optional()
    .nullable(),
  created_by: z.string().optional(),
  updated_by: z.string().optional(),
});

export type TransactionSchemaType = z.infer<typeof TransactionSchema>;
