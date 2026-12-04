import { createSlice, nanoid, PayloadAction } from "@reduxjs/toolkit";
import {
  DEFAULT_CATEGORIES,
  NEW_CATEGORY_COLOR_CYCLE,
  OTHER_ID,
} from "../constants/categories";
import { Category } from "../types/shopping";

interface CategoriesState {
  items: Category[];
}

const initialState: CategoriesState = {
  items: DEFAULT_CATEGORIES,
};

const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  reducers: {
    addCategory: {
      reducer(
        state,
        action: PayloadAction<{ id: string; name: string; emoji: string }>
      ) {
        const colorIndex =
          NEW_CATEGORY_COLOR_CYCLE[
            state.items.length % NEW_CATEGORY_COLOR_CYCLE.length
          ];
        const newCategory: Category = { ...action.payload, colorIndex };

        const otherIndex = state.items.findIndex((c) => c.id === OTHER_ID);
        if (otherIndex === -1) {
          state.items.push(newCategory);
        } else {
          state.items.splice(otherIndex, 0, newCategory);
        }
      },
      prepare(name: string, emoji: string) {
        return { payload: { id: nanoid(), name: name.trim(), emoji } };
      },
    },
    editCategory(
      state,
      action: PayloadAction<{ id: string; name: string; emoji: string }>
    ) {
      if (action.payload.id === OTHER_ID) return;

      const category = state.items.find((c) => c.id === action.payload.id);
      if (category) {
        category.name = action.payload.name.trim();
        category.emoji = action.payload.emoji;
      }
    },
    deleteCategory(state, action: PayloadAction<string>) {
      if (action.payload === OTHER_ID) return;
      state.items = state.items.filter((c) => c.id !== action.payload);
    },
  },
});

export const { addCategory, editCategory, deleteCategory } =
  categoriesSlice.actions;

export default categoriesSlice.reducer;