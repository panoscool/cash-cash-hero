import { fetcher } from "@/config/fetcher";

export async function fetchGroups() {
  return await fetcher({ method: "GET", path: "/api/groups" });
}

export async function fetchGroup(id: string, params?: { extended?: boolean }) {
  return await fetcher({ method: "GET", path: `/api/groups/${id}`, params });
}
