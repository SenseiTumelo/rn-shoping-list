import { useMemo, useState } from "react";
import { Pressable, SectionList, Switch, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import CategorySheet from "../components/CategorySheet";
import ItemSheet from "../components/ItemSheet";
import ShoppingItemRow from "../components/ShoppingItemRow";
import Toast from "../components/Toast";
import { getCategoryColor, OTHER_ID } from "../constants/categories";
import { useAppSelector } from "../store/hooks";
import { Category, ShoppingItem } from "../types/shopping";
import { groupByCategory } from "../utils/groupByCategory";

type ItemSheetState =
  | { mode: "add" }
  | { mode: "edit"; item: ShoppingItem }
  | null;

type CategorySheetState =
  | { mode: "add" }
  | { mode: "edit"; category: Category }
  | null;

const HERO_EMOJIS = ["🥬", "🍅", "🥕", "🍋", "🥑"];

export default function Index() {
  const insets = useSafeAreaInsets();
  const items = useAppSelector((state) => state.shopping.items);
  const categories = useAppSelector((state) => state.categories.items);

  const [itemSheet, setItemSheet] = useState<ItemSheetState>(null);
  const [categorySheet, setCategorySheet] = useState<CategorySheetState>(null);
  const [hideBought, setHideBought] = useState(false);
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  const toggleExpanded = (id: string) => {
    setExpandedIds((current) =>
      current.includes(id)
        ? current.filter((existing) => existing !== id)
        : [...current, id]
    );
  };

  const visibleItems = useMemo(
    () => (hideBought ? items.filter((item) => !item.purchased) : items),
    [items, hideBought]
  );

  const sections = useMemo(
    () =>
      groupByCategory(visibleItems, categories).map((section) => {
        const expanded = expandedIds.includes(section.category.id);
        return {
          category: section.category,
          total: section.data.length,
          expanded,
          data: expanded ? section.data : [],
        };
      }),
    [visibleItems, categories, expandedIds]
  );

  const leftCount = items.filter((item) => !item.purchased).length;

  const defaultCategory =
    [...expandedIds]
      .reverse()
      .find((id) => categories.some((category) => category.id === id)) ?? OTHER_ID;

  const editingCategoryItemCount =
    categorySheet?.mode === "edit"
      ? items.filter((item) => item.category === categorySheet.category.id).length
      : 0;

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-peach">
      <View className="relative h-36 flex-row items-center justify-center px-5">
        {HERO_EMOJIS.map((emoji) => (
          <Text
            key={emoji}
            accessibilityElementsHidden
            importantForAccessibility="no"
            className="mx-1 text-4xl"
          >
            {emoji}
          </Text>
        ))}
        <View className="absolute bottom-3 right-5 rounded-full bg-primary px-4 py-2">
          <Text className="text-sm font-semibold text-white">Shopping List</Text>
        </View>
      </View>

      <View className="flex-1 rounded-t-[32px] bg-white px-5 pt-5">
        <View className="flex-row items-start justify-between">
          <View>
            <Text accessibilityRole="header" className="text-2xl font-extrabold text-ink">
              My List
            </Text>
            <Text className="mt-1 text-sm font-semibold text-muted">
              {leftCount} out of {items.length} left
            </Text>
          </View>

          <View className="items-end">
            <Text className="mb-1 text-sm font-semibold text-muted">Hide bought</Text>
            <Switch
              value={hideBought}
              onValueChange={setHideBought}
              trackColor={{ false: "#D4D4E0", true: "#6C3FE0" }}
              thumbColor="#FFFFFF"
              accessibilityLabel="Hide bought items"
            />
          </View>
        </View>

        <Pressable
          onPress={() => setCategorySheet({ mode: "add" })}
          accessibilityRole="button"
          accessibilityLabel="New category"
          className="mt-3 min-h-[44px] flex-row items-center self-start rounded-full bg-primary-light px-4"
        >
          <Text className="mr-1 text-base font-bold text-primary">+</Text>
          <Text className="font-bold text-primary">New category</Text>
        </Pressable>

        <View className="mt-3 flex-1 rounded-3xl border border-neutral-100 bg-white px-3 shadow-sm">
          <SectionList
            accessibilityRole="list"
            sections={sections}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <ShoppingItemRow
                item={item}
                onEdit={(selected) => setItemSheet({ mode: "edit", item: selected })}
              />
            )}
            renderSectionHeader={({ section }) => {
              const color = getCategoryColor(section.category.colorIndex);
              const countLabel = `${section.total} ${
                section.total === 1 ? "item" : "items"
              }`;

              return (
                <View className="flex-row items-center bg-white py-1">
                  <Pressable
                    onPress={() => toggleExpanded(section.category.id)}
                    accessibilityRole="button"
                    accessibilityState={{ expanded: section.expanded }}
                    accessibilityLabel={`${section.category.name}, ${countLabel}`}
                    accessibilityHint={
                      section.expanded
                        ? "Double tap to collapse"
                        : "Double tap to show items"
                    }
                    className="min-h-[52px] flex-1 flex-row items-center"
                  >
                    <View
                      className={`mr-3 h-10 w-10 items-center justify-center rounded-full ${color.tint}`}
                    >
                      <Text className="text-lg">{section.category.emoji}</Text>
                    </View>
                    <Text className="flex-1 text-base font-extrabold text-ink">
                      {section.category.name}
                    </Text>
                    <View className="mr-2 rounded-full bg-canvas px-2.5 py-0.5">
                      <Text className="text-xs font-bold text-muted">
                        {section.total}
                      </Text>
                    </View>
                    <Text className="text-base text-muted">
                      {section.expanded ? "▾" : "▸"}
                    </Text>
                  </Pressable>

                  {section.category.id !== OTHER_ID && (
                    <Pressable
                      onPress={() =>
                        setCategorySheet({ mode: "edit", category: section.category })
                      }
                      accessibilityRole="button"
                      accessibilityLabel={`Edit category ${section.category.name}`}
                      className="ml-1 h-11 w-11 items-center justify-center rounded-full"
                    >
                      <Text className="text-base text-muted">✎</Text>
                    </Pressable>
                  )}
                </View>
              );
            }}
            renderSectionFooter={({ section }) =>
              section.expanded && section.total === 0 ? (
                <Text className="pb-3 pl-3 text-sm font-semibold text-muted">
                  No items here yet.
                </Text>
              ) : null
            }
            ItemSeparatorComponent={() => <View className="h-px bg-neutral-100" />}
            SectionSeparatorComponent={() => <View className="h-px bg-neutral-100" />}
            stickySectionHeadersEnabled={false}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 120 }}
          />
        </View>
      </View>

      <View
        pointerEvents="box-none"
        className="absolute left-0 right-0 items-center"
        style={{ bottom: insets.bottom + 24 }}
      >
        <Pressable
          onPress={() => setItemSheet({ mode: "add" })}
          accessibilityRole="button"
          accessibilityLabel="Add item"
          className="min-h-[52px] flex-row items-center rounded-full bg-primary px-7 shadow-lg active:opacity-90"
        >
          <Text className="mr-2 text-xl font-bold text-white">+</Text>
          <Text className="text-base font-bold text-white">Add Item</Text>
        </Pressable>
      </View>

      <ItemSheet
        visible={itemSheet !== null}
        mode={itemSheet?.mode === "edit" ? "edit" : "add"}
        item={itemSheet?.mode === "edit" ? itemSheet.item : undefined}
        defaultCategory={defaultCategory}
        onClose={() => setItemSheet(null)}
      />

      <CategorySheet
        visible={categorySheet !== null}
        mode={categorySheet?.mode === "edit" ? "edit" : "add"}
        category={categorySheet?.mode === "edit" ? categorySheet.category : undefined}
        itemCount={editingCategoryItemCount}
        onClose={() => setCategorySheet(null)}
      />

      <Toast />
    </SafeAreaView>
  );
}