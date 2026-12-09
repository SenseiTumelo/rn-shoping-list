import { configureStore } from "@reduxjs/toolkit";
import { DEFAULT_CATEGORIES, OTHER_ID } from "../../constants/categories";
import categoriesReducer, {
  addCategory,
  deleteCategory,
  editCategory,
} from "../categoriesSlice";
import shoppingReducer, { addItem } from "../shoppingSlice";

describe("categoriesSlice reducer", () => {
  const start = { items: DEFAULT_CATEGORIES };

  it("starts with the default categories, with 'Other' last", () => {
    const state = categoriesReducer(undefined, { type: "unknown" });

    expect(state.items).toHaveLength(DEFAULT_CATEGORIES.length);
    expect(state.items[state.items.length - 1].id).toBe(OTHER_ID);
  });

  it("adds a new category before 'Other'", () => {
    const state = categoriesReducer(start, addCategory("  Snacks  ", "🍫"));
    const names = state.items.map((c) => c.name);

    expect(names).toContain("Snacks");
    expect(state.items[state.items.length - 1].id).toBe(OTHER_ID);
    expect(state.items[state.items.length - 2]).toEqual({
      id: expect.any(String),
      name: "Snacks",
      emoji: "🍫",
      colorIndex: expect.any(Number),
    });
  });

  it("renames a category and changes its icon", () => {
    const state = categoriesReducer(
      start,
      editCategory({ id: "dairy", name: "Milk & Eggs", emoji: "🧀" })
    );
    const dairy = state.items.find((c) => c.id === "dairy");

    expect(dairy?.name).toBe("Milk & Eggs");
    expect(dairy?.emoji).toBe("🧀");
  });

  it("does not edit or delete 'Other'", () => {
    let state = categoriesReducer(
      start,
      editCategory({ id: OTHER_ID, name: "Hacked", emoji: "💥" })
    );
    state = categoriesReducer(state, deleteCategory(OTHER_ID));

    const other = state.items.find((c) => c.id === OTHER_ID);
    expect(other?.name).toBe("Other");
  });

  it("deletes a category", () => {
    const state = categoriesReducer(start, deleteCategory("bakery"));
    expect(state.items.find((c) => c.id === "bakery")).toBeUndefined();
  });
});

describe("deleting a category (integration)", () => {
  it("moves the items of a deleted category to 'Other'", () => {
    const store = configureStore({
      reducer: { shopping: shoppingReducer, categories: categoriesReducer },
    });

    store.dispatch(addCategory("Snacks", "🍫"));
    const snacks = store
      .getState()
      .categories.items.find((c) => c.name === "Snacks");
    expect(snacks).toBeDefined();

    store.dispatch(addItem("Chips", 2, snacks!.id));
    store.dispatch(addItem("Milk", 1, "dairy"));

    store.dispatch(deleteCategory(snacks!.id));

    const items = store.getState().shopping.items;
    expect(items.find((i) => i.name === "Chips")?.category).toBe(OTHER_ID);
    expect(items.find((i) => i.name === "Milk")?.category).toBe("dairy");
  });
});