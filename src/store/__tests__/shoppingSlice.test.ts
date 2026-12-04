import reducer, {
  addItem,
  deleteItem,
  editItem,
  togglePurchased,
} from "../shoppingSlice";

const milk = {
  id: "1",
  name: "Milk",
  quantity: 2,
  purchased: false,
  category: "dairy" as const,
};
const bread = {
  id: "2",
  name: "Bread",
  quantity: 1,
  purchased: false,
  category: "bakery" as const,
};

describe("shoppingSlice reducer", () => {
  it("returns the initial state", () => {
    const state = reducer(undefined, { type: "unknown" });
    expect(state).toEqual({ items: [] });
  });

  describe("addItem", () => {
    it("adds a new, not purchased item with its category", () => {
      const state = reducer({ items: [] }, addItem("Milk", 2, "dairy"));

      expect(state.items).toHaveLength(1);
      expect(state.items[0]).toEqual({
        id: expect.any(String),
        name: "Milk",
        quantity: 2,
        purchased: false,
        category: "dairy",
      });
    });

    it("uses the category 'other' when none is given", () => {
      const state = reducer({ items: [] }, addItem("Salt", 1));
      expect(state.items[0].category).toBe("other");
    });

    it("trims spaces around the name", () => {
      const state = reducer({ items: [] }, addItem("  Bread  ", 1, "bakery"));
      expect(state.items[0].name).toBe("Bread");
    });

    it("gives every item a unique id", () => {
      let state = reducer({ items: [] }, addItem("Milk", 1));
      state = reducer(state, addItem("Milk", 1));

      expect(state.items[0].id).not.toBe(state.items[1].id);
    });
  });

  describe("editItem", () => {
    it("updates name, quantity and category but keeps the rest", () => {
      const state = reducer(
        { items: [{ ...milk, purchased: true }] },
        editItem({ id: "1", name: "Oat milk", quantity: 3, category: "other" })
      );

      expect(state.items[0]).toEqual({
        id: "1",
        name: "Oat milk",
        quantity: 3,
        purchased: true,
        category: "other",
      });
    });

    it("only changes the item with the matching id", () => {
      const state = reducer(
        { items: [milk, bread] },
        editItem({ id: "1", name: "Oat milk", quantity: 3, category: "dairy" })
      );

      expect(state.items[1]).toEqual(bread);
    });

    it("does nothing when the id does not exist", () => {
      const start = { items: [milk] };
      const state = reducer(
        start,
        editItem({ id: "999", name: "Ghost", quantity: 1, category: "other" })
      );

      expect(state).toEqual(start);
    });
  });

  describe("deleteItem", () => {
    it("removes only the item with the matching id", () => {
      const state = reducer({ items: [milk, bread] }, deleteItem("1"));
      expect(state.items).toEqual([bread]);
    });

    it("does nothing when the id does not exist", () => {
      const state = reducer({ items: [milk] }, deleteItem("999"));
      expect(state.items).toEqual([milk]);
    });
  });

  describe("togglePurchased", () => {
    it("flips purchased to true and back to false", () => {
      let state = reducer({ items: [milk] }, togglePurchased("1"));
      expect(state.items[0].purchased).toBe(true);

      state = reducer(state, togglePurchased("1"));
      expect(state.items[0].purchased).toBe(false);
    });
  });
});