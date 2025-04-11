import { model, Model, models, Schema, Types, Document } from "mongoose";

export interface IAccount extends Document<Types.ObjectId> {
  provider_account_id: string;
  provider: string;
  user_id: Types.ObjectId;
  picture?: string;
}

const AccountSchema: Schema = new Schema(
  {
    provider_account_id: { type: String, required: true },
    provider: { type: String, required: true },
    user_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
    picture: { type: String, required: false },
  },
  {
    timestamps: true,
  }
);

AccountSchema.index({ provider: 1, provider_account_id: 1 }, { unique: true });
AccountSchema.index({ user_id: 1, provider: 1 }, { unique: true });

const AccountModel: Model<IAccount> = models.Account ?? model<IAccount>("Account", AccountSchema);

export default AccountModel;
