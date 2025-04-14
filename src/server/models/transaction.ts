import { TRANSACTION_TYPES } from "@/lib/constants";
import { Document, Model, Schema, model, models, Types } from "mongoose";
import { ETransactionType } from "@/lib/types/transaction";

interface IExpenseSplit {
  user_id: Types.ObjectId;
  percentage: number;
}

export interface ITransaction extends Document<string> {
  user_id: Types.ObjectId;
  group_id: string;
  type: ETransactionType;
  category: string;
  date: string;
  amount: number;
  currency: string;
  description: string;
  original_amount?: number;
  original_currency?: string;
  exchange_rate?: number;
  expense_split?: IExpenseSplit[];
  created_by: Types.ObjectId;
  created_at: Date;
  updated_by?: Types.ObjectId;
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
    _id: { type: String, required: true, auto: false },
    user_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
    group_id: { type: String, required: true, index: true },
    type: { type: String, required: true, enum: TRANSACTION_TYPES },
    category: { type: String, required: true },
    date: { type: String, required: true },
    amount: { type: Number, required: true },
    currency: { type: String, required: true },
    description: { type: String, trim: true },
    original_amount: { type: Number },
    original_currency: { type: String },
    exchange_rate: { type: Number },
    expense_split: {
      type: [
        {
          user_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
          percentage: { type: Number, required: true },
        },
      ],
    },
    created_by: { type: Schema.Types.ObjectId, ref: "User" },
    updated_by: { type: Schema.Types.ObjectId, ref: "User" },
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  }
);

const TransactionModel: Model<ITransaction> =
  models?.Transaction || model("Transaction", TransactionSchema);

export default TransactionModel;
