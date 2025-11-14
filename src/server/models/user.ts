import {
  type Document,
  type Model,
  model,
  models,
  Schema,
  Types,
} from "mongoose";
import type { UserSession } from "@/lib/auth/core/cookies";

export interface IUser extends Document<string> {
  name: string;
  email: string;
  password: string | null;
  picture: string | null;
  role: UserSession["role"];
  setup_complete: boolean; // Indicate if the default group and categories are created (post-setup step)
  created_at: Date;
  updated_at: Date;
}

const UserSchema: Schema = new Schema(
  {
    _id: {
      type: String,
      required: true,
      default: () => new Types.ObjectId().toString(),
    }, // use string instead of ObjectId
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    password: { type: String, required: false, trim: true, default: null },
    picture: { type: String, required: false, default: null },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    setup_complete: { type: Boolean, default: false },
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
);

UserSchema.index({ email: 1 }, { unique: true });

const UserModel: Model<IUser> = models.User ?? model("User", UserSchema);

export default UserModel;
