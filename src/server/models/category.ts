import { TRANSACTION_TYPES } from "@/lib/constants";
import { Document, Model, Schema, model, models } from "mongoose";
import { ETransactionType } from "@/lib/types/transaction";

export interface ICategory extends Document {
  _id: string;
  user_id: Document["_id"];
  name: string;
  type: ETransactionType;
  icon: string;
  created_at: Date;
  updated_at: Date;
}

const CategorySchema: Schema = new Schema(
  {
    _id: { type: String, required: true, auto: false },
    user_id: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true, trim: true },
    type: { type: String, required: true, enum: TRANSACTION_TYPES },
    icon: { type: String, required: false, trim: true, lowercase: true },
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  }
);

// Compound index to ensure unique category names per user
CategorySchema.index({ user_id: 1, name: 1 }, { unique: true });

const CategoryModel: Model<ICategory> = models?.Category || model("Category", CategorySchema);

export default CategoryModel;
