import { GROUP_TYPES } from "@/constants";
import { GroupType } from "@/lib/types/group";
import { Document, model, Model, models, Schema, Types } from "mongoose";

export interface IMember {
  user_id: string;
  expense_split_percentage: number;
}

export interface IGroup extends Document<string> {
  user_id: string;
  type: GroupType;
  name: string;
  currency: string;
  description?: string;
  members?: IMember[];
  active: boolean;
  created_at: Date;
  updated_at: Date;
}

const GroupSchema: Schema = new Schema(
  {
    _id: { type: String, required: true, default: () => new Types.ObjectId().toString() },
    user_id: { type: String, required: true },
    type: { type: String, required: true, enum: GROUP_TYPES, default: "personal" },
    name: { type: String, required: true, trim: true, lowercase: true },
    currency: { type: String, required: false, default: "EUR" },
    description: { type: String, required: false },
    members: {
      type: [
        {
          _id: false, // Prevent creation of an _id field for each member
          user_id: { type: String, required: true },
          expense_split_percentage: { type: Number, required: true },
        },
      ],
      required: false,
      default: undefined, // Default to undefined instead of an empty array
    },
    active: { type: Boolean, required: false, default: true },
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  }
);

// Compound index to ensure unique group names
GroupSchema.index({ user_id: 1, name: 1 }, { unique: true });

const GroupModel: Model<IGroup> = models.Group ?? model<IGroup>("Group", GroupSchema);

export default GroupModel;
