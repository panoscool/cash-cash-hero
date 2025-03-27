import { Resend } from "resend";
import { env } from "./env";

const resend = new Resend(env.RESEND_API_KEY);

export type TEmail = {
  to: string;
  subject: string;
  html: string;
};

export const sendViaResend = async (email: TEmail) => {
  return await resend.emails.send({
    from: env.RESEND_SENDER_EMAIL,
    ...email,
  });
};
