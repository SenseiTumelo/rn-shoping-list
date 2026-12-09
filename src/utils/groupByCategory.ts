import { findCategory, OTHER_ID } from "../constants/categories";
import { Category, ShoppingItem } from "../types/shopping";

export interface ItemSection {
  category: Category;
  data: ShoppingItem[];
}

export function groupByCategory(
  items: ShoppingItem[],
  categories: Category[]
): ItemSection[] {
  return categories
    .map((category) => ({
      category,
      data: items.filter(
        (item) => findCategory(categories, item.category).id === category.id
      ),
    }))
    .filter((section) => section.data.length > 0 || section.category.id !== OTHER_ID);
}