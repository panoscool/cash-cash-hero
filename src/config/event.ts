import { type CreateEmailOptions, Resend } from "resend";
import { env } from "./env";

const resend = new Resend(env.RESEND_API_KEY);

export const sendViaResend = async (payload: CreateEmailOptions) => {
  return await resend.emails.send(payload);
};
