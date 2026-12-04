import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { showFeedback } from "../store/feedbackSlice";
import { useAppDispatch } from "../store/hooks";
import { addItem } from "../store/shoppingSlice";
import { CategoryId } from "../types/shopping";
import { parseQuantity } from "../utils/parseQuantity";
import { validateItem } from "../utils/validateItem";
import CategoryPicker from "./CategoryPicker";

export default function AddItemForm() {
  const dispatch = useAppDispatch();
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [category, setCategory] = useState<CategoryId>("other");

  const handleAdd = () => {
    const error = validateItem(name, quantity);
    if (error) {
      dispatch(showFeedback({ message: error, type: "error" }));
      return;
    }

    const trimmedName = name.trim();
    dispatch(addItem(trimmedName, parseQuantity(quantity), category));
    dispatch(
      showFeedback({ message: `Added "${trimmedName}" to your list.`, type: "success" })
    );
    setName("");
    setQuantity("1");
  };

  return (
    <View>
      <View className="flex-row">
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Item name"
          placeholderTextColor="#6B6B6B"
          maxLength={40}
          returnKeyType="done"
          onSubmitEditing={handleAdd}
          accessibilityLabel="Item name"
          className="mr-3 flex-1 rounded-full bg-white px-5 py-3 text-base font-semibold text-ink"
        />
        <TextInput
          value={quantity}
          onChangeText={setQuantity}
          keyboardType="number-pad"
          maxLength={2}
          accessibilityLabel="Quantity"
          className="w-16 rounded-full bg-white px-3 py-3 text-center text-base font-semibold text-ink"
        />
      </View>

      <View className="mt-3">
        <CategoryPicker value={category} onChange={setCategory} />
      </View>

      <Pressable
        onPress={handleAdd}
        accessibilityRole="button"
        accessibilityLabel="Add item"
        className="min-h-[48px] items-center justify-center rounded-full bg-ink active:opacity-80"
      >
        <Text className="text-base font-bold text-white">Add item</Text>
      </Pressable>
    </View>
  );
}