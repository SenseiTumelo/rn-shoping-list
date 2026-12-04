import { useMemo, useState } from "react";
import { Pressable, SectionList, Switch, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import ItemSheet from "../components/ItemSheet";
import ShoppingItemRow from "../components/ShoppingItemRow";
import Toast from "../components/Toast";
import { useAppSelector } from "../store/hooks";
import { ShoppingItem } from "../types/shopping";
import { groupByCategory } from "../utils/groupByCategory";


type SheetState = { mode: "add" } | { mode: "edit"; item: ShoppingItem } | null;

const HERO_EMOJIS = ["🥬", "🍅", "🥕", "🍋", "🥑"];

export default function Index() {
  const insets = useSafeAreaInsets();
  const items = useAppSelector((state) => state.shopping.items);
  const [sheet, setSheet] = useState<SheetState>(null);
  const [hideBought, setHideBought] = useState(false);

  const visibleItems = useMemo(
    () => (hideBought ? items.filter((item) => !item.purchased) : items),
    [items, hideBought]
  );
  const sections = useMemo(() => groupByCategory(visibleItems), [visibleItems]);
  const leftCount = items.filter((item) => !item.purchased).length;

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

        <View className="mt-4 flex-1 rounded-3xl border border-neutral-100 bg-white px-3 shadow-sm">
          <SectionList
            accessibilityRole="list"
            sections={sections}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <ShoppingItemRow
                item={item}
                onEdit={(selected) => setSheet({ mode: "edit", item: selected })}
              />
            )}
            renderSectionHeader={({ section }) => (
              <View
                accessibilityRole="header"
                className="mb-1 mt-4 flex-row items-center bg-white"
              >
                <View
                  className={`mr-2 h-3 w-3 rounded-full ${section.category.dotClass}`}
                />
                <Text className="text-xs font-bold uppercase tracking-wide text-muted">
                  {section.category.label} ({section.data.length})
                </Text>
              </View>
            )}
            ItemSeparatorComponent={() => <View className="h-px bg-neutral-100" />}
            stickySectionHeadersEnabled={false}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 120 }}
            ListEmptyComponent={
              <Text className="mt-8 text-center text-base font-semibold text-muted">
                {items.length === 0
                  ? "Your list is empty. Tap Add Item to start!"
                  : "Everything is bought. Nice!"}
              </Text>
            }
          />
        </View>
      </View>

      <View
        pointerEvents="box-none"
        className="absolute left-0 right-0 items-center"
        style={{ bottom: insets.bottom + 24 }}
      >
        <Pressable
          onPress={() => setSheet({ mode: "add" })}
          accessibilityRole="button"
          accessibilityLabel="Add item"
          className="min-h-[52px] flex-row items-center rounded-full bg-primary px-7 shadow-lg active:opacity-90"
        >
          <Text className="mr-2 text-xl font-bold text-white">+</Text>
          <Text className="text-base font-bold text-white">Add Item</Text>
        </Pressable>
      </View>

      <ItemSheet
        visible={sheet !== null}
        mode={sheet?.mode === "edit" ? "edit" : "add"}
        item={sheet?.mode === "edit" ? sheet.item : undefined}
        onClose={() => setSheet(null)}
      />

      <Toast />
    </SafeAreaView>
  );
}