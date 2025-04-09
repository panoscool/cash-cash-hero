import { notFound } from "next/navigation";
import { handleError } from "./errors/handle-error";

export async function wrapServiceCall<T>(fn: () => Promise<T>) {
  try {
    const data = await fn();
    return { data } as const;
  } catch (err) {
    const { error } = handleError(err);

    if (error.code === "NOT_FOUND") {
      notFound(); // throws to Next.js
    }

    console.error(`[${error.code}] ${error.message}`);
    return { error } as const;
  }
}
