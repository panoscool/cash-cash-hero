import { fetcher } from "@/config/fetcher";

export async function fetchGroups(params: { active?: boolean }) {
  return await fetcher({ method: "GET", path: "/api/groups", params });
}

export async function fetchGroup(id: string, params?: { extended?: boolean }) {
  return await fetcher({ method: "GET", path: `/api/groups/${id}`, params });
}
