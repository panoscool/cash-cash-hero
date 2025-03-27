import { TRANSACTION_TYPES } from "@/lib/constants";
import { z } from "zod";

export const CategorySchema = z.object({
  name: z.string().min(3, { message: "Category name is required" }),
  icon: z.string().optional(),
  type: z.enum(TRANSACTION_TYPES),
});

export type CategorySchemaType = z.infer<typeof CategorySchema>;
