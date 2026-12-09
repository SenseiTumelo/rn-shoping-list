import { DEFAULT_CATEGORIES } from "../../constants/categories";
import { Category, ShoppingItem } from "../../types/shopping";
import { groupByCategory } from "../groupByCategory";

function makeItem(id: string, category: string): ShoppingItem {
  return { id, name: id, quantity: 1, purchased: false, category };
}

describe("groupByCategory", () => {
  it("shows every category except an empty 'Other'", () => {
    const sections = groupByCategory([], DEFAULT_CATEGORIES);

    expect(sections.map((s) => s.category.id)).toEqual([
      "produce",
      "dairy",
      "meat",
      "bakery",
      "household",
    ]);
  });

  it("groups items under their category", () => {
    const sections = groupByCategory(
      [
        makeItem("milk", "dairy"),
        makeItem("apple", "produce"),
        makeItem("cheese", "dairy"),
      ],
      DEFAULT_CATEGORIES
    );

    const dairy = sections.find((s) => s.category.id === "dairy");
    expect(dairy?.data.map((i) => i.id)).toEqual(["milk", "cheese"]);
  });

  it("keeps empty custom categories visible", () => {
    const snacks: Category = { id: "snacks", name: "Snacks", emoji: "🍫", colorIndex: 0 };
    const other = DEFAULT_CATEGORIES[DEFAULT_CATEGORIES.length - 1];

    const sections = groupByCategory([], [snacks, other]);

    expect(sections).toHaveLength(1);
    expect(sections[0].category.id).toBe("snacks");
    expect(sections[0].data).toEqual([]);
  });

  it("keeps the order of the category list", () => {
    const sections = groupByCategory(
      [makeItem("soap", "household"), makeItem("apple", "produce")],
      DEFAULT_CATEGORIES
    );

    expect(sections.map((s) => s.category.id)).toEqual([
      "produce",
      "dairy",
      "meat",
      "bakery",
      "household",
    ]);
  });

  it("puts items with an unknown or missing category into 'other'", () => {
    const missing = {
      id: "old",
      name: "Old item",
      quantity: 1,
      purchased: false,
    } as ShoppingItem;
    const unknown = makeItem("lost", "deleted-category");

    const sections = groupByCategory([missing, unknown], DEFAULT_CATEGORIES);
    const other = sections.find((s) => s.category.id === "other");

    expect(other?.data).toEqual([missing, unknown]);
  });
});