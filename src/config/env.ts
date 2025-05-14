import { z } from "zod";

export const isDevelopment = process.env.NODE_ENV === "development";

export const cfg = {
  AUTH_SENDER_EMAIL: "auth-no-reply@cchero.net",
};

export const env = z
  .object({
    MONGODB_URI: z.string().min(1),
    RESEND_API_KEY: z.string().min(1),
    CLOUDINARY_NAME: z.string().min(1),
    CLOUDINARY_API_KEY: z.string().min(1),
    CLOUDINARY_API_SECRET: z.string().min(1),
    REDIS_URL: z.string().url(),
    REDIS_TOKEN: z.string().min(1),
    GOOGLE_CLIENT_ID: z.string().min(1),
    GOOGLE_CLIENT_SECRET: z.string().min(1),
    NEXT_PUBLIC_BASE_URL: z.string().min(1),
  })
  .parse(process.env);
