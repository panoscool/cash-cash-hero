import { Document, model, Model, models, Schema, Types } from "mongoose";

interface IPeriod {
  period: string; // "YYYY-MM"
  is_settled: boolean;
}

interface ISettlement extends Document<string> {
  group_id: string;
  year: string; // "YYYY"
  periods: IPeriod[];
  created_at: Date;
  updated_at: Date;
}

const SettlementSchema = new Schema(
  {
    _id: { type: String, required: true, default: () => new Types.ObjectId().toString() },
    group_id: { type: String, required: true, index: true },
    year: { type: String, required: true, index: true },
    periods: [
      {
        period: { type: String, required: true },
        is_settled: { type: Boolean, default: false },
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
  }
);

const SettlementModel: Model<ISettlement> =
  models.Settlement ?? model<ISettlement>("Settlement", SettlementSchema);

export default SettlementModel;
