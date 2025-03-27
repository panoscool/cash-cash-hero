import { Document, model, Model, models, Schema } from "mongoose";

interface IPeriod {
  period: string; // "YYYY-MM"
  is_settled: boolean;
}

interface ISettlement extends Document {
  group_id: string;
  year: string; // "YYYY"
  periods: IPeriod[];
  created_by: Document["_id"];
  updated_by: Document["_id"] | null;
}

const SettlementSchema = new Schema<ISettlement>(
  {
    group_id: { type: String, required: true, index: true },
    year: { type: String, required: true, index: true },
    periods: [
      {
        period: { type: String, required: true },
        is_settled: { type: Boolean, default: false },
      },
    ],
    created_by: { type: Schema.Types.ObjectId, ref: "User", required: true },
    updated_by: { type: Schema.Types.ObjectId, ref: "User", default: null },
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  }
);

const SettlementModel: Model<ISettlement> =
  models?.Settlement || model("Settlement", SettlementSchema);

export default SettlementModel;
