import { useMemo } from "react";
import { SectionList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AddItemForm from "../components/AddItemForm";
import ShoppingItemRow from "../components/ShoppingItemRow";
import Toast from "../components/Toast";
import { useAppSelector } from "../store/hooks";
import { groupByCategory } from "../utils/groupByCategory";

export default function Index() {
  const items = useAppSelector((state) => state.shopping.items);
  const sections = useMemo(() => groupByCategory(items), [items]);
  const boughtCount = items.filter((item) => item.purchased).length;

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-sun">
      <View className="px-5 pt-4">
        <Text
          accessibilityRole="header"
          className="text-4xl font-extrabold text-ink"
        >
          Shopping List
        </Text>
        <Text className="mb-4 mt-1 text-base font-semibold text-ink/70">
          {items.length} {items.length === 1 ? "item" : "items"} · {boughtCount} bought
        </Text>

        <AddItemForm />
      </View>

      <View className="mt-5 flex-1 rounded-t-[40px] bg-white px-5 pt-4">
        <SectionList
          accessibilityRole="list"
          sections={sections}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ShoppingItemRow item={item} />}
          renderSectionHeader={({ section }) => (
            <View
              accessibilityRole="header"
              className="mb-3 mt-4 flex-row items-center bg-white"
            >
              <View
                className={`mr-2 h-3 w-3 rounded-full ${section.category.dotClass}`}
              />
              <Text className="text-sm font-bold uppercase tracking-wide text-muted">
                {section.category.label} ({section.data.length})
              </Text>
            </View>
          )}
          ItemSeparatorComponent={() => <View className="h-3" />}
          stickySectionHeadersEnabled={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 48 }}
          ListEmptyComponent={
            <Text className="mt-6 text-center text-base font-semibold text-muted">
              Your list is empty. Add your first item above!
            </Text>
          }
        />
      </View>

      <Toast />
    </SafeAreaView>
  );
}