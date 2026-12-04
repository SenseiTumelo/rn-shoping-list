export type CategoryId =
  | "produce"
  | "dairy"
  | "meat"
  | "bakery"
  | "household"
  | "other";

export interface ShoppingItem {
  id: string;
  name: string;
  quantity: number;
  purchased: boolean;
  category: CategoryId;
}