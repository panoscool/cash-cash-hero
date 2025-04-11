import { GROUP_TYPES } from "@/lib/constants";
import { Document, model, Model, models, Schema, Types } from "mongoose";
import { EGroupType } from "@/lib/types/group";

export interface IMember {
  user_id: string;
  expense_split_percentage: number;
}

export interface IGroup extends Document<string> {
  user_id: Types.ObjectId;
  type: EGroupType;
  name: string;
  currency: string;
  description: string | null;
  members: IMember[] | null;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

const GroupSchema: Schema = new Schema(
  {
    _id: { type: String, required: true, auto: false },
    user_id: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    type: { type: String, required: true, enum: GROUP_TYPES, default: "personal" },
    name: { type: String, required: true, trim: true },
    currency: { type: String, default: "EUR" },
    description: { type: String, default: null },
    members: {
      type: [
        {
          user_id: { type: Schema.Types.ObjectId, required: true },
          expense_split_percentage: { type: Number, required: true },
        },
      ],
      default: null,
    },
    is_active: { type: Boolean, default: true },
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  }
);

const GroupModel: Model<IGroup> = models?.Group || model("Group", GroupSchema);

export default GroupModel;
