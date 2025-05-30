import { fetcher } from "@/config/fetcher";

export async function fetchStatistics(params: Record<string, string>) {
  return await fetcher({ method: "GET", path: `/api/statistics`, params });
}
