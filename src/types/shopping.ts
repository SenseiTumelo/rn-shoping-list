export interface ShoppingItem {
  id: string;
  name: string;
  quantity: number;
  purchased: boolean;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
  colorIndex: number;
}