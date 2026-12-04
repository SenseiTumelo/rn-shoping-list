import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { useAppDispatch } from "../store/hooks";
import { addItem } from "../store/shoppingSlice";
import BrutalBox from "./BrutalBox";
import { parseQuantity } from "../utils/parseQuantity";
import { showFeedback } from "../store/feedbackSlice";
import { validateItem } from "../utils/validateItem";
import { CategoryId } from "../types/shopping";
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
    dispatch(addItem(trimmedName, parseQuantity(quantity)));
    dispatch(
      showFeedback({ message: `Added "${trimmedName}" to your list.`, type: "success" })
    );
    setName("");
    setQuantity("1");
  };
  return (
    <BrutalBox className="bg-brand-blue p-4">
      <View className="flex-row">
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Item name"
          placeholderTextColor="#555555"
          maxLength={40}
          returnKeyType="done"
          onSubmitEditing={handleAdd}
          accessibilityLabel="Item name"
          className="mr-3 flex-1 border-4 border-ink bg-white px-3 py-2 text-base font-bold text-ink"
        />
        <TextInput
          value={quantity}
          onChangeText={setQuantity}
          keyboardType="number-pad"
          maxLength={2}
          accessibilityLabel="Quantity"
          className="w-16 border-4 border-ink bg-white px-3 py-2 text-center text-base font-bold text-ink"
        />
      </View>
      <View className="mt-3">
        <CategoryPicker value={category} onChange={setCategory} />
      </View>
      <Pressable
        onPress={handleAdd}
        accessibilityRole="button"
        accessibilityLabel="Add item"
        className="mt-3 items-center border-4 border-ink bg-brand-pink py-3 active:opacity-70"
      >
        <Text className="text-base font-extrabold uppercase text-ink">
          Add item
        </Text>
      </Pressable>
    </BrutalBox>
  );
}