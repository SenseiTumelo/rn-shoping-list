import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { OTHER_ID } from "../constants/categories";
import { showFeedback } from "../store/feedbackSlice";
import { useAppDispatch } from "../store/hooks";
import { addItem } from "../store/shoppingSlice";
import { validateItem } from "../utils/validateItem";
import CategoryPicker from "./CategoryPicker";

export default function AddItemForm() {
  const dispatch = useAppDispatch();
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [category, setCategory] = useState<string>(OTHER_ID);

  const decrease = () => setQuantity((q) => Math.max(1, q - 1));
  const increase = () => setQuantity((q) => Math.min(99, q + 1));

  const handleAdd = () => {
    const error = validateItem(name, String(quantity));
    if (error) {
      dispatch(showFeedback({ message: error, type: "error" }));
      return;
    }

    const trimmedName = name.trim();
    dispatch(addItem(trimmedName, quantity, category));
    dispatch(
      showFeedback({ message: `Added "${trimmedName}" to your list.`, type: "success" })
    );
    setName("");
    setQuantity(1);
  };

  return (
    <View className="rounded-3xl bg-white p-4 shadow-sm">
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Item name"
        placeholderTextColor="#6E6E85"
        maxLength={40}
        returnKeyType="done"
        onSubmitEditing={handleAdd}
        accessibilityLabel="Item name"
        className="rounded-2xl border-2 border-primary px-4 py-3 text-base font-semibold text-ink"
      />

      <View className="mt-3 flex-row items-center rounded-2xl bg-canvas p-1">
        <Pressable
          onPress={decrease}
          disabled={quantity <= 1}
          accessibilityRole="button"
          accessibilityLabel="Decrease quantity"
          className={`h-11 w-11 items-center justify-center rounded-xl bg-white ${
            quantity <= 1 ? "opacity-40" : ""
          }`}
        >
          <Text className="text-xl font-bold text-primary">−</Text>
        </Pressable>

        <Text
          accessibilityLabel={`Quantity ${quantity}`}
          className="flex-1 text-center text-lg font-extrabold text-ink"
        >
          {quantity}
        </Text>

        <Pressable
          onPress={increase}
          disabled={quantity >= 99}
          accessibilityRole="button"
          accessibilityLabel="Increase quantity"
          className={`h-11 w-11 items-center justify-center rounded-xl bg-white ${
            quantity >= 99 ? "opacity-40" : ""
          }`}
        >
          <Text className="text-xl font-bold text-primary">+</Text>
        </Pressable>
      </View>

      <View className="mt-3">
        <CategoryPicker value={category} onChange={setCategory} />
      </View>

      <Pressable
        onPress={handleAdd}
        accessibilityRole="button"
        accessibilityLabel="Add item"
        className="min-h-[48px] items-center justify-center rounded-full bg-primary active:opacity-80"
      >
        <Text className="text-base font-bold text-white">Add item</Text>
      </Pressable>
    </View>
  );
}