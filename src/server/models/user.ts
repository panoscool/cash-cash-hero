import { model, Model, models, Schema } from "mongoose";

export interface IUser {
  name: string;
  email: string;
  password: string | null;
  image: string | null;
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
    image: { type: String, default: null },
    preferences: {
      group: { type: String, default: undefined },
      category: { type: String, default: undefined },
      currency: { type: String, default: undefined },
    },
  },
  {
    timestamps: true,
  }
);

const UserModel: Model<IUser> = models?.User || model("User", UserSchema);

export default UserModel;
