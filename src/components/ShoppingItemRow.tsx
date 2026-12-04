import { Pressable, Text, View } from "react-native";
import { getCategory } from "../constants/categories";
import { useAppDispatch } from "../store/hooks";
import { togglePurchased } from "../store/shoppingSlice";
import { ShoppingItem } from "../types/shopping";

interface ShoppingItemRowProps {
  item: ShoppingItem;
  onEdit: (item: ShoppingItem) => void;
}

export default function ShoppingItemRow({ item, onEdit }: ShoppingItemRowProps) {
  const dispatch = useAppDispatch();
  const category = getCategory(item.category);

  return (
    <View className="flex-row items-center py-3">
      <Pressable
        onPress={() => dispatch(togglePurchased(item.id))}
        hitSlop={10}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: item.purchased }}
        accessibilityLabel={item.name}
        accessibilityHint="Double tap to mark as purchased or not purchased"
        className={`h-7 w-7 items-center justify-center rounded-lg ${
          item.purchased ? "bg-primary" : "border-2 border-neutral-300 bg-white"
        }`}
      >
        {item.purchased && (
          <Text className="text-sm font-bold text-white">✓</Text>
        )}
      </Pressable>

      <Pressable
        onPress={() => onEdit(item)}
        accessibilityRole="button"
        accessibilityLabel={`Edit ${item.name}, quantity ${item.quantity}`}
        className="ml-3 min-h-[44px] flex-1 flex-row items-center"
      >
        <View
          className={`mr-3 h-10 w-10 items-center justify-center rounded-full ${
            category.tintClass
          } ${item.purchased ? "opacity-50" : ""}`}
        >
          <Text className="text-lg">{category.emoji}</Text>
        </View>

        <Text
          className={`flex-1 text-base font-bold ${
            item.purchased ? "text-muted line-through" : "text-ink"
          }`}
        >
          {item.name}{" "}
          <Text className="font-normal text-muted">({item.quantity})</Text>
        </Text>

        <Text className="text-xl text-muted">›</Text>
      </Pressable>
    </View>
  );
}