import { createSlice, nanoid, PayloadAction } from "@reduxjs/toolkit";
import { OTHER_ID } from "../constants/categories";
import { ShoppingItem } from "../types/shopping";
import { deleteCategory } from "./categoriesSlice";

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
      prepare(name: string, quantity: number, category: string = OTHER_ID) {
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
        category: string;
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
  extraReducers: (builder) => {
    builder.addCase(deleteCategory, (state, action) => {
      state.items.forEach((item) => {
        if (item.category === action.payload) {
          item.category = OTHER_ID;
        }
      });
    });
  },
});

export const { addItem, editItem, deleteItem, togglePurchased } =
  shoppingSlice.actions;

export default shoppingSlice.reducer;