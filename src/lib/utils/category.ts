import { DEFAULT_CATEGORIES } from "@/constants";
import type { CategorySchemaType } from "@/lib/schema/category";
import type { GroupedCategories, TCategory } from "@/lib/types/category";
import type { ICategory } from "@/server/models/category";

export const mapCategoryToFormValues = (
  category: TCategory,
): CategorySchemaType => ({
  name: category.name,
  type: category.type,
  icon: category.icon,
});

export const mapCategoryForResponse = (category: ICategory): TCategory => ({
  id: category._id,
  user_id: category.user_id,
  name: category.name,
  type: category.type,
  icon: category.icon,
  created_at: category.created_at.toISOString(),
  updated_at: category.updated_at?.toISOString(),
});

export const sortedCategories = (categories: TCategory[] = []) => {
  const categoryOrder = DEFAULT_CATEGORIES.map((cat) => cat.name);

  return categories?.sort((a, b) => {
    const indexA = categoryOrder.indexOf(a.name);
    const indexB = categoryOrder.indexOf(b.name);

    const normalizedA = indexA === -1 ? Number.MAX_SAFE_INTEGER : indexA;
    const normalizedB = indexB === -1 ? Number.MAX_SAFE_INTEGER : indexB;

    return normalizedA - normalizedB;
  });
};

export const getGroupedCategories = (categories: TCategory[] = []) => {
  return categories.reduce((acc, category) => {
    if (!acc[category.type]) {
      acc[category.type] = [];
    }
    acc[category.type].push(category);
    return acc;
  }, {} as GroupedCategories);
};
