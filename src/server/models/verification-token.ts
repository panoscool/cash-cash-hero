import { model, Schema, Model, Document, models } from "mongoose";

export type TTokenType = "email-verification" | "password-reset" | "two-factor";

export interface IVerificationToken extends Document {
  _id: string;
  user_id?: string;
  email: string;
  token: string;
  type: string;
  expires: Date;
}

const VerificationToken: Schema = new Schema(
  {
    user_id: { type: Schema.Types.ObjectId, ref: "User", required: false },
    email: { type: String, required: true, unique: true },
    token: { type: String, required: true, unique: true },
    type: { type: String, required: true },
    expires: { type: Date, required: true },
  },
  {
    timestamps: true,
  }
);

const VerificationTokenModel: Model<IVerificationToken> =
  models?.VerificationToken || model("VerificationToken", VerificationToken);

export default VerificationTokenModel;
