import { CategoryId, ShoppingItem } from "../../types/shopping";
import { groupByCategory } from "../groupByCategory";

function makeItem(id: string, category: CategoryId): ShoppingItem {
  return { id, name: id, quantity: 1, purchased: false, category };
}

describe("groupByCategory", () => {
  it("returns an empty list when there are no items", () => {
    expect(groupByCategory([])).toEqual([]);
  });

  it("groups items under their category", () => {
    const sections = groupByCategory([
      makeItem("milk", "dairy"),
      makeItem("apple", "produce"),
      makeItem("cheese", "dairy"),
    ]);

    const dairy = sections.find((s) => s.category.id === "dairy");
    expect(dairy?.data.map((i) => i.id)).toEqual(["milk", "cheese"]);
  });

  it("skips categories that have no items", () => {
    const sections = groupByCategory([makeItem("apple", "produce")]);

    expect(sections).toHaveLength(1);
    expect(sections[0].category.id).toBe("produce");
  });

  it("keeps the order of the category list", () => {
    const sections = groupByCategory([
      makeItem("soap", "household"),
      makeItem("apple", "produce"),
      makeItem("milk", "dairy"),
    ]);

    expect(sections.map((s) => s.category.id)).toEqual([
      "produce",
      "dairy",
      "household",
    ]);
  });

  it("puts items without a category into 'other'", () => {
    const oldItem = {
      id: "old",
      name: "Old item",
      quantity: 1,
      purchased: false,
    } as ShoppingItem;

    const sections = groupByCategory([oldItem]);

    expect(sections[0].category.id).toBe("other");
    expect(sections[0].data).toEqual([oldItem]);
  });
});