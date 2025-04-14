import { TCategory } from "@/lib/types/category";
import { ICategory } from "@/server/models/category";
import { toString } from "@/lib/utils/object-transform";

export const mapCategoryForResponse = (category: ICategory): TCategory => ({
  id: toString(category._id),
  user_id: toString(category.user_id),
  name: category.name,
  type: category.type,
  icon: category.icon,
  created_at: toString(category.created_at),
  updated_at: toString(category.updated_at),
});
