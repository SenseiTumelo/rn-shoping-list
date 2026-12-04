import { CategoryId } from "../types/shopping";

export interface Category {
  id: CategoryId;
  label: string;
  emoji: string;
  dotClass: string;
  tintClass: string;
}

export const CATEGORIES: Category[] = [
  { id: "produce", label: "Produce", emoji: "🥦", dotClass: "bg-green-500", tintClass: "bg-green-100" },
  { id: "dairy", label: "Dairy", emoji: "🥛", dotClass: "bg-sky-500", tintClass: "bg-sky-100" },
  { id: "meat", label: "Meat & Fish", emoji: "🥩", dotClass: "bg-red-500", tintClass: "bg-red-100" },
  { id: "bakery", label: "Bakery", emoji: "🍞", dotClass: "bg-amber-600", tintClass: "bg-amber-100" },
  { id: "household", label: "Household", emoji: "🧴", dotClass: "bg-purple-500", tintClass: "bg-purple-100" },
  { id: "other", label: "Other", emoji: "🛒", dotClass: "bg-neutral-400", tintClass: "bg-neutral-100" },
];

export const DEFAULT_CATEGORY: CategoryId = "other";

export function getCategory(id?: string): Category {
  return (
    CATEGORIES.find((category) => category.id === id) ??
    CATEGORIES[CATEGORIES.length - 1]
  );
}