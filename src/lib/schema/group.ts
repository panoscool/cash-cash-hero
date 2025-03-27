import { GROUP_TYPES } from "@/lib/constants";
import { z } from "zod";

export const GroupSchema = z.object({
  name: z.string().min(3, { message: "Group name is required" }),
  type: z.enum(GROUP_TYPES),
  currency: z.string().min(1, { message: "Currency is required" }),
  description: z.string().optional(),
  is_active: z.boolean().default(true),
  members: z
    .array(z.object({ user_id: z.string(), expense_split_percentage: z.number() }))
    .optional()
    .nullable(),
});

export type GroupSchemaType = z.infer<typeof GroupSchema>;

export const GroupMemberSchema = z.object({
  user_id: z.string().optional(),
  name: z.string().optional(),
  email: z.string().min(1, { message: "Email is required" }),
  expense_split_percentage: z
    .string()
    .min(0, { message: "Expense split percentage is required" })
    .max(100, { message: "Expense split percentage should be 0 - 100" })
    .transform((val) => Number(val)),
});

export const GroupMembersSchema = z.object({
  members: z.array(GroupMemberSchema).nonempty(),
});

export type GroupMemberSchemaType = z.infer<typeof GroupMemberSchema>;
