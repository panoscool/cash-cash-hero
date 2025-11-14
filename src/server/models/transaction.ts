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

interface IExpenseSplit {
  user_id: string;
  percentage: number;
  fixed_amount?: number;
}

interface ICategory {
  name: string;
  icon: string;
}

export interface ITransaction extends Document<string> {
  user_id: string;
  group_id: string;
  category: ICategory;
  type: EntryType;
  date: string;
  amount: number;
  currency: string;
  description: string;
  original_amount?: number;
  original_currency?: string;
  exchange_rate?: number;
  expense_split?: IExpenseSplit[];
  created_by: string;
  updated_by?: string;
  created_at: Date;
  updated_at: Date;
}

export interface ITransactionGrouped {
  date: string;
  incomes: number;
  expenses: number;
  currency: string;
  transactions: ITransaction[];
}

const TransactionSchema: Schema = new Schema(
  {
    _id: {
      type: String,
      required: true,
      default: () => new Types.ObjectId().toString(),
    },
    user_id: { type: String, required: true },
    group_id: { type: String, required: true },
    type: { type: String, required: true, enum: ENTRY_TYPES },
    date: { type: String, required: true }, // YYYY-MM-DD
    amount: { type: Number, required: true },
    currency: { type: String, required: true },
    description: { type: String, required: false, trim: true },
    original_amount: { type: Number, required: false },
    original_currency: { type: String, required: false },
    exchange_rate: { type: Number, required: false },
    category: {
      name: { type: String, required: true },
      icon: { type: String, required: true },
    },
    expense_split: {
      type: [
        {
          _id: false, // Prevent creation of an _id field for each split
          user_id: { type: String, required: true },
          percentage: { type: Number, required: true },
        },
      ],
      required: false,
      default: undefined, // to avoid empty array
    },
    created_by: { type: String, required: true },
    updated_by: { type: String, required: false },
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
);

// Compound index for group_id and date
TransactionSchema.index({ group_id: 1, date: 1 });

const TransactionModel: Model<ITransaction> =
  models.Transaction ?? model("Transaction", TransactionSchema);

export default TransactionModel;
