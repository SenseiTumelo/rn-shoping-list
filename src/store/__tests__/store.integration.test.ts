import { configureStore } from "@reduxjs/toolkit";
import feedbackReducer, {
  clearFeedback,
  showFeedback,
} from "../feedbackSlice";
import shoppingReducer, {
  addItem,
  deleteItem,
  editItem,
  togglePurchased,
} from "../shoppingSlice";

function createTestStore() {
  return configureStore({
    reducer: {
      shopping: shoppingReducer,
      feedback: feedbackReducer,
    },
  });
}

describe("shopping list store (integration)", () => {
  it("handles the whole life of an item: add, buy, edit, delete", () => {
    const store = createTestStore();

    store.dispatch(addItem("Milk", 2));
    expect(store.getState().shopping.items).toHaveLength(1);

    const { id } = store.getState().shopping.items[0];

    store.dispatch(togglePurchased(id));
    expect(store.getState().shopping.items[0].purchased).toBe(true);

    store.dispatch(
      editItem({ id, name: "Oat milk", quantity: 5, category: "dairy" })
    );
    expect(store.getState().shopping.items[0]).toEqual({
      id,
      name: "Oat milk",
      quantity: 5,
      purchased: true,
      category: "dairy",
    });

    store.dispatch(deleteItem(id));
    expect(store.getState().shopping.items).toHaveLength(0);
  });

  it("keeps several items independent of each other", () => {
    const store = createTestStore();

    store.dispatch(addItem("Milk", 1));
    store.dispatch(addItem("Bread", 2));
    store.dispatch(addItem("Eggs", 12));

    const [milk, bread, eggs] = store.getState().shopping.items;

    store.dispatch(deleteItem(bread.id));
    store.dispatch(togglePurchased(eggs.id));

    const items = store.getState().shopping.items;
    expect(items.map((i) => i.name)).toEqual(["Milk", "Eggs"]);
    expect(items.find((i) => i.id === milk.id)?.purchased).toBe(false);
    expect(items.find((i) => i.id === eggs.id)?.purchased).toBe(true);
  });

  it("shows and clears feedback messages", () => {
    const store = createTestStore();

    store.dispatch(showFeedback({ message: "Added Milk", type: "success" }));
    expect(store.getState().feedback.message).toBe("Added Milk");
    expect(store.getState().feedback.type).toBe("success");

    store.dispatch(clearFeedback());
    expect(store.getState().feedback.message).toBeNull();
  });

  it("changes the feedback id every time a message is shown", () => {
    const store = createTestStore();

    store.dispatch(showFeedback({ message: "Oops", type: "error" }));
    const firstId = store.getState().feedback.id;

    store.dispatch(showFeedback({ message: "Oops", type: "error" }));
    expect(store.getState().feedback.id).toBe(firstId + 1);
  });
});