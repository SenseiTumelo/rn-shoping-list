import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { useAppDispatch } from "../store/hooks";
import { addItem } from "../store/shoppingSlice";
import BrutalBox from "./BrutalBox";
import { parseQuantity } from "../utils/parseQuantity";

export default function AddItemForm() {
  const dispatch = useAppDispatch();
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("1");

   const handleAdd = () => {
    const trimmedName = name.trim();
    if (!trimmedName) return;

    dispatch(addItem(trimmedName, parseQuantity(quantity)));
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
          accessibilityLabel="Item name"
          className="mr-3 flex-1 border-4 border-ink bg-white px-3 py-2 text-base font-bold text-ink"
        />
        <TextInput
          value={quantity}
          onChangeText={setQuantity}
          keyboardType="number-pad"
          accessibilityLabel="Quantity"
          className="w-16 border-4 border-ink bg-white px-3 py-2 text-center text-base font-bold text-ink"
        />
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