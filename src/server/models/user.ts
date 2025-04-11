import { UserSession } from "@/lib/auth/core/cookies";
import { model, Model, models, Schema, Document, Types } from "mongoose";

export interface IUser extends Document<Types.ObjectId> {
  name: string;
  email: string;
  password: string | null;
  picture: string | null;
  role: UserSession["role"];
  preferences: {
    group: string | undefined;
    category: string | undefined;
    currency: string | undefined;
  };
}

const UserSchema: Schema = new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true, unique: true, index: true },
  password: { type: String, required: false, trim: true, default: null },
  picture: { type: String, default: null },
  role: { type: String, enum: ["user", "admin"], default: "user" },
  preferences: {
    group: { type: String, default: undefined },
    category: { type: String, default: undefined },
    currency: { type: String, default: undefined },
  },
});

const UserModel: Model<IUser> = models.User ?? model<IUser>("User", UserSchema);

export default UserModel;
