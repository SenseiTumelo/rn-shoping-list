import { Category } from "../types/shopping";

export const OTHER_ID = "other";

export const DEFAULT_CATEGORIES: Category[] = [
  { id: "produce", name: "Produce", emoji: "🥦", colorIndex: 0 },
  { id: "dairy", name: "Dairy", emoji: "🥛", colorIndex: 1 },
  { id: "meat", name: "Meat & Fish", emoji: "🥩", colorIndex: 2 },
  { id: "bakery", name: "Bakery", emoji: "🍞", colorIndex: 3 },
  { id: "household", name: "Household", emoji: "🧴", colorIndex: 4 },
  { id: OTHER_ID, name: "Other", emoji: "🛒", colorIndex: 5 },
];

export const CATEGORY_COLORS = [
  { dot: "bg-green-500", tint: "bg-green-100" },
  { dot: "bg-sky-500", tint: "bg-sky-100" },
  { dot: "bg-red-500", tint: "bg-red-100" },
  { dot: "bg-amber-600", tint: "bg-amber-100" },
  { dot: "bg-purple-500", tint: "bg-purple-100" },
  { dot: "bg-neutral-400", tint: "bg-neutral-100" },
  { dot: "bg-pink-500", tint: "bg-pink-100" },
  { dot: "bg-teal-500", tint: "bg-teal-100" },
];

export const NEW_CATEGORY_COLOR_CYCLE = [0, 1, 2, 3, 4, 6, 7];

export const EMOJI_CHOICES = [
  "🍎", "🥕", "🧀", "🐟", "🍫", "🥤", "🧃", "🍝",
  "🧼", "🏠", "💊", "🐶", "🎁", "🧺", "🔧", "🌿",
];

export function getCategoryColor(colorIndex: number) {
  return CATEGORY_COLORS[colorIndex % CATEGORY_COLORS.length];
}

export function findCategory(categories: Category[], id?: string): Category {
  return (
    categories.find((category) => category.id === id) ??
    categories.find((category) => category.id === OTHER_ID) ??
    DEFAULT_CATEGORIES[DEFAULT_CATEGORIES.length - 1]
  );
}