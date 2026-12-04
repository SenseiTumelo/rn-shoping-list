import { createSlice, nanoid, PayloadAction } from "@reduxjs/toolkit";
import { CategoryId, ShoppingItem } from "../types/shopping";

interface ShoppingState {
  items: ShoppingItem[];
}

const initialState: ShoppingState = {
  items: [],
};

const shoppingSlice = createSlice({
  name: "shopping",
  initialState,
  reducers: {
    addItem: {
      reducer(state, action: PayloadAction<ShoppingItem>) {
        state.items.push(action.payload);
      },
      prepare(name: string, quantity: number, category: CategoryId = "other") {
        return {
          payload: {
            id: nanoid(),
            name: name.trim(),
            quantity,
            purchased: false,
            category,
          } as ShoppingItem,
        };
      },
    },
    editItem(
      state,
      action: PayloadAction<{
        id: string;
        name: string;
        quantity: number;
        category: CategoryId;
      }>
    ) {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item) {
        item.name = action.payload.name.trim();
        item.quantity = action.payload.quantity;
        item.category = action.payload.category;
      }
    },
    deleteItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    togglePurchased(state, action: PayloadAction<string>) {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) {
        item.purchased = !item.purchased;
      }
    },
  },
});

export const { addItem, editItem, deleteItem, togglePurchased } =
  shoppingSlice.actions;

export default shoppingSlice.reducer;