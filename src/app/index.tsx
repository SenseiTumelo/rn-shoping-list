import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AddItemForm from "../components/AddItemForm";
import BrutalBox from "../components/BrutalBox";
import ShoppingItemRow from "../components/ShoppingItemRow";
import { useAppSelector } from "../store/hooks";
import Toast from "../components/Toast";

export default function Index() {
  const items = useAppSelector((state) => state.shopping.items);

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

        <FlatList
          accessibilityRole="list" 
          className="mt-6"
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ShoppingItemRow item={item} />}
          ItemSeparatorComponent={() => <View className="h-3" />}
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