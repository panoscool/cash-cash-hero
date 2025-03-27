import { TRANSACTION_TYPES } from "@/lib/constants";
import { Document, Model, Schema, model, models } from "mongoose";
import { ETransactionType } from "@/lib/types/transaction";

interface IExpenseSplit {
  user_id: Document["_id"];
  percentage: number;
}

export interface ITransaction extends Document {
  _id: string;
  user_id: Document["_id"];
  group_id: string;
  type: ETransactionType;
  category: string;
  date: string;
  amount: number;
  details: string;
  description: string;
  expense_split: IExpenseSplit[] | null;
  created_by: string;
  updated_by: string | null;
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
    _id: { type: String, required: true, auto: false },
    user_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
    group_id: { type: String, required: true, index: true },
    type: { type: String, required: true, enum: TRANSACTION_TYPES },
    category: { type: String, required: true },
    date: { type: String, required: true },
    amount: { type: Number, required: true },
    description: { type: String, trim: true },
    details: { type: String, trim: true },
    expense_split: {
      type: [
        {
          user_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
          percentage: { type: Number, required: true },
        },
      ],
      default: null,
    },
    created_by: { type: Schema.Types.ObjectId, ref: "User" },
    updated_by: { type: Schema.Types.ObjectId, ref: "User", default: null },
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
