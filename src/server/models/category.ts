import {
  type Document,
  type Model,
  model,
  models,
  Schema,
  Types,
} from "mongoose";
import { ENTRY_TYPES } from "@/constants";
import type { EntryType } from "@/lib/types/common";

export interface ICategory extends Document<string> {
  user_id: string;
  name: string;
  type: EntryType;
  icon: string;
  created_at: Date;
  updated_at: Date;
}

const CategorySchema: Schema = new Schema(
  {
    _id: {
      type: String,
      required: true,
      default: () => new Types.ObjectId().toString(),
    },
    user_id: { type: String, required: true },
    name: { type: String, required: true, trim: true, lowercase: true },
    type: { type: String, required: true, enum: ENTRY_TYPES },
    icon: { type: String, required: true },
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
);

// Compound index to ensure unique category names
CategorySchema.index({ user_id: 1, name: 1, type: 1 }, { unique: true });

const CategoryModel: Model<ICategory> =
  models.Category ?? model("Category", CategorySchema);

export default CategoryModel;
