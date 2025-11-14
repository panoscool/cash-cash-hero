import { fetcher } from "@/config/fetcher";
import { normalizeKeys } from "@/lib/utils/filters";

type CommonParams = {
  period?: string;
  year?: string;
};

export async function fetchGroups(params: { active?: boolean }) {
  const filters = normalizeKeys(params, ["active"]);

  return await fetcher({ method: "GET", path: "/api/groups", params: filters });
}

export async function fetchGroup(id: string, params?: { extended?: boolean }) {
  const filters = normalizeKeys(params, ["extended"]);

  return await fetcher({
    method: "GET",
    path: `/api/groups/${id}`,
    params: filters,
  });
}

// Settlements

export async function fetchSettlements(groupId: string, params: CommonParams) {
  return await fetcher({
    method: "GET",
    path: `/api/groups/${groupId}/settlements`,
    params,
  });
}

// Budgets

export async function fetchBudgets(groupId: string, params: CommonParams) {
  return await fetcher({
    method: "GET",
    path: `/api/groups/${groupId}/budgets`,
    params,
  });
}
