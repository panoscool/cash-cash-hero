import { Document, model, Model, models, Schema, Types } from "mongoose";

interface ISettlement extends Document<string> {
  group_id: string;
  period: string; // "YYYY-MM"
  settled: boolean;
  created_by: string;
  updated_by?: string;
  created_at: Date;
  updated_at: Date;
}

const SettlementSchema = new Schema(
  {
    _id: { type: String, required: true, default: () => new Types.ObjectId().toString() },
    group_id: { type: String, required: true },
    period: { type: String, required: true, trim: true, match: /^\d{4}-(0[1-9]|1[0-2])$/ }, // YYYY-MM format
    settled: { type: Boolean, default: false },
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

// Compound index for group_id and period
SettlementSchema.index({ group_id: 1, period: 1 }, { unique: true });

const SettlementModel: Model<ISettlement> =
  models.Settlement ?? model<ISettlement>("Settlement", SettlementSchema);

export default SettlementModel;
