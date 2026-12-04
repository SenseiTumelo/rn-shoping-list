import { CategoryId } from "../types/shopping";

export interface Category {
  id: CategoryId;
  label: string;
  bgClass: string;
}

export const CATEGORIES: Category[] = [
  { id: "produce", label: "Produce", bgClass: "bg-brand-green" },
  { id: "dairy", label: "Dairy", bgClass: "bg-brand-blue" },
  { id: "meat", label: "Meat & Fish", bgClass: "bg-brand-red" },
  { id: "bakery", label: "Bakery", bgClass: "bg-brand-yellow" },
  { id: "household", label: "Household", bgClass: "bg-brand-pink" },
  { id: "other", label: "Other", bgClass: "bg-white" },
];

export const DEFAULT_CATEGORY: CategoryId = "other";

export function getCategory(id?: string): Category {
  return (
    CATEGORIES.find((category) => category.id === id) ??
    CATEGORIES[CATEGORIES.length - 1]
  );
}