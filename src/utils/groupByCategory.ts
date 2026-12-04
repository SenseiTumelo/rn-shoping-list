import { Category, CATEGORIES, getCategory } from "../constants/categories";
import { ShoppingItem } from "../types/shopping";

export interface ItemSection {
  category: Category;
  data: ShoppingItem[];
}

export function groupByCategory(items: ShoppingItem[]): ItemSection[] {
  return CATEGORIES.map((category) => ({
    category,
    data: items.filter((item) => getCategory(item.category).id === category.id),
  })).filter((section) => section.data.length > 0);
}