import { UserSession } from "@/lib/auth/core/cookies";
import { model, Model, models, Schema, Document } from "mongoose";

export interface IUser {
  _id: Document["_id"];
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

const UserSchema: Schema = new Schema(
  {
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
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform(doc, ret) {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
      },
    },
    toObject: {
      virtuals: true,
      transform(doc, ret) {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
      },
    },
  }
);

const UserModel: Model<IUser> = models?.User || model("User", UserSchema);

export default UserModel;
