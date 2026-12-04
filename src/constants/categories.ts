import { CategoryId } from "../types/shopping";

export interface Category {
  id: CategoryId;
  label: string;
  dotClass: string;
}

export const CATEGORIES: Category[] = [
  { id: "produce", label: "Produce", dotClass: "bg-green-500" },
  { id: "dairy", label: "Dairy", dotClass: "bg-sky-500" },
  { id: "meat", label: "Meat & Fish", dotClass: "bg-red-500" },
  { id: "bakery", label: "Bakery", dotClass: "bg-amber-700" },
  { id: "household", label: "Household", dotClass: "bg-purple-500" },
  { id: "other", label: "Other", dotClass: "bg-neutral-400" },
];

export const DEFAULT_CATEGORY: CategoryId = "other";

export function getCategory(id?: string): Category {
  return (
    CATEGORIES.find((category) => category.id === id) ??
    CATEGORIES[CATEGORIES.length - 1]
  );
}