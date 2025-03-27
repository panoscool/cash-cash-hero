import { model, Schema, Model, Document, models } from "mongoose";

export interface IUser extends Document {
  _id: Document["_id"];
  name: string;
  email: string;
  password: string | null;
  image: string | null;
  is_oauth: boolean;
  salt: string | null;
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
    is_oauth: { type: Boolean, default: false },
    salt: { type: String, default: null },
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
