import { z } from "zod";
import { ENTRY_TYPES } from "@/constants";

export const CategorySchema = z.object({
  name: z.string().min(3, {
    error: "Category name is required",
  }),
  icon: z.string(),
  type: z.enum(ENTRY_TYPES),
});

export type CategorySchemaType = z.infer<typeof CategorySchema>;
