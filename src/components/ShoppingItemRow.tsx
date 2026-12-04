import { useState } from "react";
import { useAppDispatch } from "../store/hooks";
import { ShoppingItem } from "../types/shopping";
import { parseQuantity } from "../utils/parseQuantity";
import BrutalBox from "./BrutalBox";
import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { deleteItem, editItem, togglePurchased } from "../store/shoppingSlice";
import { showFeedback } from "../store/feedbackSlice";
import { validateItem } from "../utils/validateItem";
import { CategoryId } from "../types/shopping";
import CategoryPicker from "./CategoryPicker";

interface ShoppingItemRowProps {
  item: ShoppingItem;
}

export default function ShoppingItemRow({ item }: ShoppingItemRowProps) {
  const dispatch = useAppDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [draftName, setDraftName] = useState(item.name);
  const [draftQuantity, setDraftQuantity] = useState(String(item.quantity));
  const [draftCategory, setDraftCategory] = useState<CategoryId>(item.category);
  const startEditing = () => {
    setDraftName(item.name);
    setDraftQuantity(String(item.quantity));
    setIsEditing(true);
    setDraftCategory(item.category ?? "other");
  };

  const handleSave = () => {
    const error = validateItem(draftName, draftQuantity);
    if (error) {
      dispatch(showFeedback({ message: error, type: "error" }));
      return;
    }

    const trimmedName = draftName.trim();
    dispatch(
      editItem({
        id: item.id,
        name: trimmedName,
        quantity: parseQuantity(draftQuantity),
        category: draftCategory,
      })
    );
    dispatch(showFeedback({ message: `Updated "${trimmedName}".`, type: "success" }));
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

    const handleDelete = () => {
    Alert.alert("Delete item", `Remove "${item.name}" from your list?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
               onPress: () => {
          dispatch(deleteItem(item.id));
          dispatch(
            showFeedback({ message: `Deleted "${item.name}".`, type: "success" })
          );
        },
      },
    ]);
  };

  if (isEditing) {
    return (
      <BrutalBox className="bg-brand-blue p-3">
        <View className="flex-row">
          <TextInput
            value={draftName}
            onChangeText={setDraftName}
            placeholder="Item name"
            placeholderTextColor="#555555"
            accessibilityLabel={`New name for ${item.name}`}
            className="mr-3 flex-1 border-4 border-ink bg-white px-3 py-2 text-base font-bold text-ink"
          />
          <TextInput
            value={draftQuantity}
            onChangeText={setDraftQuantity}
            keyboardType="number-pad"
            accessibilityLabel={`New quantity for ${item.name}`}
            className="w-16 border-4 border-ink bg-white px-3 py-2 text-center text-base font-bold text-ink"
          />
        </View>
        <View className="mt-3">
          <CategoryPicker value={draftCategory} onChange={setDraftCategory} />
        </View>
        <View className="mt-3 flex-row">
          <Pressable
            onPress={handleSave}
            accessibilityRole="button"
            accessibilityLabel={`Save changes to ${item.name}`}
            className="mr-3 flex-1 items-center border-4 border-ink bg-brand-green py-2 active:opacity-70"
          >
            <Text className="font-extrabold uppercase text-ink">Save</Text>
          </Pressable>
          <Pressable
            onPress={handleCancel}
            accessibilityRole="button"
            accessibilityLabel={`Cancel editing ${item.name}`}
            className="flex-1 items-center border-4 border-ink bg-white py-2 active:opacity-70"
          >
            <Text className="font-extrabold uppercase text-ink">Cancel</Text>
          </Pressable>
        </View>
      </BrutalBox>
    );
  }

  return (
    <BrutalBox
      className={`flex-row items-center p-3 ${
        item.purchased ? "bg-brand-green" : "bg-white"
      }`}
    >
      <Pressable
        onPress={() => dispatch(togglePurchased(item.id))}
        hitSlop={8}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: item.purchased }}
        accessibilityLabel={item.name}
        accessibilityHint="Double tap to mark as purchased or not purchased"
        className="mr-3 h-8 w-8 items-center justify-center border-4 border-ink bg-white"
      >
        {item.purchased && (
          <Text className="text-lg font-extrabold text-ink">✓</Text>
        )}
      </Pressable>

      <View className="flex-1">
        <Text
          accessibilityElementsHidden
          importantForAccessibility="no"
          className={`text-lg font-extrabold text-ink ${
            item.purchased ? "line-through" : ""
          }`}
        >
          {item.name}
        </Text>
      </View>

      <View
        accessible
        accessibilityLabel={`Quantity ${item.quantity}`}
        className="mr-2 border-4 border-ink bg-brand-yellow px-2 py-1"
      >
        <Text className="font-extrabold text-ink">x{item.quantity}</Text>
      </View>

            <Pressable
        onPress={startEditing}
        accessibilityRole="button"
        accessibilityLabel={`Edit ${item.name}`}
        className="mr-2 min-h-[44px] items-center justify-center border-4 border-ink bg-brand-pink px-2 active:opacity-70"
      >
        <Text className="font-extrabold uppercase text-ink">Edit</Text>
      </Pressable>

      <Pressable
        onPress={handleDelete}
        accessibilityRole="button"
        accessibilityLabel={`Delete ${item.name}`}
        className="min-h-[44px] min-w-[44px] items-center justify-center border-4 border-ink bg-brand-red active:opacity-70"
      >
        <Text className="font-extrabold text-ink">✕</Text>
      </Pressable>
    </BrutalBox>
  );
}