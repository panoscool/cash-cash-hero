import { TRANSACTION_TYPES } from "@/lib/constants";
import { ETransactionType } from "@/lib/types/transaction";
import { Document, Model, model, models, Schema, Types } from "mongoose";

interface IExpenseSplit {
  user_id: string;
  percentage: number;
}

interface ICategory {
  name: string;
  icon: string;
}

export interface ITransaction extends Document<string> {
  user_id: string;
  group_id: string;
  category: ICategory;
  type: ETransactionType;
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
    _id: { type: String, required: true, default: () => new Types.ObjectId().toString() },
    user_id: { type: String, required: true },
    group_id: { type: String, required: true, index: true },
    type: { type: String, required: true, enum: TRANSACTION_TYPES },
    date: { type: String, required: true },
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
  }
);

const TransactionModel: Model<ITransaction> =
  models.Transaction ?? model<ITransaction>("Transaction", TransactionSchema);

export default TransactionModel;
