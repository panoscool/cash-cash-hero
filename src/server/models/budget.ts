import {
  type Document,
  type Model,
  model,
  models,
  Schema,
  Types,
} from "mongoose";

export interface IBudget extends Document<string> {
  group_id: string;
  period: string; // YYYY-MM
  amount: number;
  created_at: Date;
  updated_at: Date;
}

const BudgetSchema: Schema = new Schema(
  {
    _id: {
      type: String,
      required: true,
      default: () => new Types.ObjectId().toString(),
    },
    group_id: { type: String, required: true },
    period: {
      type: String,
      required: true,
      trim: true,
      match: /^\d{4}-(0[1-9]|1[0-2])$/,
    }, // YYYY-MM
    amount: { type: Number, required: true, min: 0 },
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
);

// One budget per group per period
BudgetSchema.index({ group_id: 1, period: 1 }, { unique: true });

const BudgetModel: Model<IBudget> =
  models.Budget ?? model("Budget", BudgetSchema);

export default BudgetModel;
