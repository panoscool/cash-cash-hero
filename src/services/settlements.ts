import { fetcher } from "@/config/fetcher";

export async function fetchSettlements(groupId: string, params: { period: string }) {
  return await fetcher({ method: "GET", path: `/api/groups/${groupId}/settlements`, params });
}

export async function fetchSettlement(groupId: string, params: { period?: string; year?: string }) {
  return await fetcher({ method: "GET", path: `/api/groups/${groupId}/settlements`, params });
}
