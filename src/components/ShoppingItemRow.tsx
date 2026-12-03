import { Pressable, Text, View } from "react-native";
import { useAppDispatch } from "../store/hooks";
import { togglePurchased } from "../store/shoppingSlice";
import { ShoppingItem } from "../types/shopping";
import BrutalBox from "./BrutalBox";

interface ShoppingItemRowProps {
  item: ShoppingItem;
}

export default function ShoppingItemRow({ item }: ShoppingItemRowProps) {
  const dispatch = useAppDispatch();

  return (
    <BrutalBox
      className={`flex-row items-center p-3 ${
        item.purchased ? "bg-brand-green" : "bg-white"
      }`}
    >
      <Pressable
        onPress={() => dispatch(togglePurchased(item.id))}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: item.purchased }}
        accessibilityLabel={`Mark ${item.name} as purchased`}
        className="mr-3 h-8 w-8 items-center justify-center border-4 border-ink bg-white"
      >
        {item.purchased && (
          <Text className="text-lg font-extrabold text-ink">✓</Text>
        )}
      </Pressable>

      <View className="flex-1">
        <Text
          className={`text-lg font-extrabold text-ink ${
            item.purchased ? "line-through" : ""
          }`}
        >
          {item.name}
        </Text>
      </View>

      <View className="border-4 border-ink bg-brand-yellow px-2 py-1">
        <Text className="font-extrabold text-ink">x{item.quantity}</Text>
      </View>
    </BrutalBox>
  );
}