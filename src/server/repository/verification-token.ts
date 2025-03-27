import VerificationTokenModel, { TTokenType } from "@/server/models/verification-token";

export async function createVerificationToken(token: {
  email: string;
  token: string;
  expires: Date;
  type: TTokenType;
}) {
  return await VerificationTokenModel.create(token);
}

export async function getVerificationTokenByEmail(email: string) {
  return await VerificationTokenModel.findOne({ email: { $eq: email } });
}

export async function getVerificationTokenByToken(token: string) {
  return await VerificationTokenModel.findOne({ token: { $eq: token } });
}

export async function deleteVerificationTokenById(id: string) {
  return await VerificationTokenModel.deleteOne({ _id: { $eq: id } });
}
