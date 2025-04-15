import { TCategory } from "@/lib/types/category";
import { ICategory } from "@/server/models/category";

export const mapCategoryForResponse = (category: ICategory): TCategory => ({
  id: category._id,
  user_id: category.user_id,
  name: category.name,
  type: category.type,
  icon: category.icon,
  created_at: category.created_at.toISOString(),
  updated_at: category.updated_at?.toISOString(),
});
