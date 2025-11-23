import {
  type Document,
  type Model,
  model,
  models,
  Schema,
  Types,
} from "mongoose";

export interface MemberSettlement {
  _id: string;
  from: string;
  to: string;
  amount: number;
  settled: boolean;
}

export interface ISettlement extends Document<string> {
  group_id: string;
  period: string; // "YYYY-MM"
  members: MemberSettlement[];
  created_by: string;
  updated_by?: string;
  created_at: Date;
  updated_at: Date;
}

const SettlementSchema = new Schema<ISettlement>(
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
    }, // YYYY-MM format
    members: [
      {
        _id: {
          type: String,
          required: true,
          default: () => new Types.ObjectId().toString(),
        },
        from: { type: String, required: true },
        to: { type: String, required: true },
        amount: { type: Number, required: true },
        settled: { type: Boolean, default: false },
      },
    ],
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

// Compound index for group_id and period
SettlementSchema.index({ group_id: 1, period: 1 }, { unique: true });

// TODO: Fix Model type
const SettlementModel =
  models.Settlement ?? model("Settlement", SettlementSchema);

export default SettlementModel;
