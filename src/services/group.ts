import { fetcher } from "@/config/fetcher";
import { normalizeKeys } from "@/lib/utils/filters";

export async function fetchGroups(params: { active?: boolean }) {
  const filters = normalizeKeys(params, ["active"]);

  return await fetcher({ method: "GET", path: "/api/groups", params: filters });
}

export async function fetchGroup(id: string, params?: { extended?: boolean }) {
  const filters = normalizeKeys(params, ["extended"]);

  return await fetcher({ method: "GET", path: `/api/groups/${id}`, params: filters });
}
