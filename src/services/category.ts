import { fetcher } from "@/config/fetcher";
import type { EntryType } from "@/lib/types/common";

export async function fetchCategories(params?: { type?: EntryType }) {
  return await fetcher({ method: "GET", path: "/api/categories", params });
}

export async function fetchCategory(id: string) {
  return await fetcher({ method: "GET", path: `/api/categories/${id}` });
}
