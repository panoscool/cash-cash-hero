import {
  type Document,
  type Model,
  model,
  models,
  Schema,
  Types,
} from "mongoose";

export interface IAccount extends Document<string> {
  provider_account_id: string;
  provider: string;
  user_id: string;
  picture?: string;
  created_at: Date;
}

const AccountSchema: Schema = new Schema(
  {
    _id: {
      type: String,
      required: true,
      default: () => new Types.ObjectId().toString(),
    },
    provider_account_id: { type: String, required: true },
    provider: { type: String, required: true },
    user_id: { type: String, required: true },
    picture: { type: String, required: false },
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
);

AccountSchema.index({ user_id: 1, provider: 1 }, { unique: true });
AccountSchema.index({ provider: 1, provider_account_id: 1 }, { unique: true });

const AccountModel: Model<IAccount> =
  models.Account ?? model("Account", AccountSchema);

export default AccountModel;
