import { TRANSACTION_TYPES } from "@/lib/constants";
import { Document, Model, Schema, Types, model, models } from "mongoose";
import { ETransactionType } from "@/lib/types/transaction";

export interface ICategory extends Document<string> {
  user_id: string;
  name: string;
  type: ETransactionType;
  icon: string;
  created_at: Date;
  updated_at: Date;
}

const CategorySchema: Schema = new Schema(
  {
    _id: { type: String, required: true, default: () => new Types.ObjectId().toString() },
    user_id: { type: String, required: true },
    group_id: { type: String, required: false },
    name: { type: String, required: true, trim: true, lowercase: true },
    type: { type: String, required: true, enum: TRANSACTION_TYPES },
    icon: { type: String, required: true },
    created_by: { type: String, required: false },
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  }
);

// Compound index to ensure unique category names per user and group
CategorySchema.index({ user_id: 1, name: 1 }, { unique: true });
CategorySchema.index({ group_id: 1, name: 1 }, { unique: true, sparse: true });

const CategoryModel: Model<ICategory> =
  models.Category ?? model<ICategory>("Category", CategorySchema);

export default CategoryModel;
