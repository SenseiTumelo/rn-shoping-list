import { useMemo } from "react";
import { SectionList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AddItemForm from "../components/AddItemForm";
import BrutalBox from "../components/BrutalBox";
import ShoppingItemRow from "../components/ShoppingItemRow";
import Toast from "../components/Toast";
import { useAppSelector } from "../store/hooks";
import { groupByCategory } from "../utils/groupByCategory";

export default function Index() {
  const items = useAppSelector((state) => state.shopping.items);
  const sections = useMemo(() => groupByCategory(items), [items]);

  return (
    <SafeAreaView className="flex-1 bg-cream">
      <View className="flex-1 px-5 pt-4">
        <BrutalBox className="mb-4 bg-brand-yellow p-4" containerClassName="mb-3">
          <Text
            accessibilityRole="header"
            className="text-3xl font-extrabold uppercase text-ink"
          >
            Shopping List
          </Text>
        </BrutalBox>

        <AddItemForm />

        <SectionList
          accessibilityRole="list"
          className="mt-6"
          sections={sections}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ShoppingItemRow item={item} />}
          renderSectionHeader={({ section }) => (
            <View
              accessibilityRole="header"
              className={`mb-3 mt-3 self-start border-4 border-ink px-3 py-1 ${section.category.bgClass}`}
            >
              <Text className="text-base font-extrabold uppercase text-ink">
                {section.category.label} ({section.data.length})
              </Text>
            </View>
          )}
          ItemSeparatorComponent={() => <View className="h-3" />}
          stickySectionHeadersEnabled={false}
          contentContainerStyle={{ paddingBottom: 24 }}
          ListEmptyComponent={
            <Text className="mt-4 text-center text-base font-bold text-ink">
              Your list is empty. Add your first item above!
            </Text>
          }
        />
      </View>
      <Toast />
    </SafeAreaView>
  );
}