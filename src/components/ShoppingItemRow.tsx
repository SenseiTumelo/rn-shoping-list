import { useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { showFeedback } from "../store/feedbackSlice";
import { useAppDispatch } from "../store/hooks";
import { deleteItem, editItem, togglePurchased } from "../store/shoppingSlice";
import { CategoryId, ShoppingItem } from "../types/shopping";
import { parseQuantity } from "../utils/parseQuantity";
import { validateItem } from "../utils/validateItem";
import CategoryPicker from "./CategoryPicker";

interface ShoppingItemRowProps {
  item: ShoppingItem;
}

export default function ShoppingItemRow({ item }: ShoppingItemRowProps) {
  const dispatch = useAppDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [draftName, setDraftName] = useState(item.name);
  const [draftQuantity, setDraftQuantity] = useState(String(item.quantity));
  const [draftCategory, setDraftCategory] = useState<CategoryId>(
    item.category ?? "other"
  );

  const startEditing = () => {
    setDraftName(item.name);
    setDraftQuantity(String(item.quantity));
    setDraftCategory(item.category ?? "other");
    setIsEditing(true);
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
      <View className="rounded-3xl bg-sun-soft p-3">
        <View className="flex-row">
          <TextInput
            value={draftName}
            onChangeText={setDraftName}
            placeholder="Item name"
            placeholderTextColor="#6B6B6B"
            maxLength={40}
            accessibilityLabel={`New name for ${item.name}`}
            className="mr-3 flex-1 rounded-full bg-white px-4 py-3 text-base font-semibold text-ink"
          />
          <TextInput
            value={draftQuantity}
            onChangeText={setDraftQuantity}
            keyboardType="number-pad"
            maxLength={2}
            accessibilityLabel={`New quantity for ${item.name}`}
            className="w-16 rounded-full bg-white px-3 py-3 text-center text-base font-semibold text-ink"
          />
        </View>

        <View className="mt-3">
          <CategoryPicker value={draftCategory} onChange={setDraftCategory} />
        </View>

        <View className="flex-row">
          <Pressable
            onPress={handleSave}
            accessibilityRole="button"
            accessibilityLabel={`Save changes to ${item.name}`}
            className="mr-3 min-h-[44px] flex-1 items-center justify-center rounded-full bg-ink active:opacity-80"
          >
            <Text className="font-bold text-white">Save</Text>
          </Pressable>
          <Pressable
            onPress={handleCancel}
            accessibilityRole="button"
            accessibilityLabel={`Cancel editing ${item.name}`}
            className="min-h-[44px] flex-1 items-center justify-center rounded-full bg-white active:opacity-80"
          >
            <Text className="font-bold text-ink">Cancel</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View
      className={`flex-row items-center rounded-3xl p-3 ${
        item.purchased ? "bg-neutral-100" : "bg-sun-pale"
      }`}
    >
      <Pressable
        onPress={() => dispatch(togglePurchased(item.id))}
        hitSlop={8}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: item.purchased }}
        accessibilityLabel={item.name}
        accessibilityHint="Double tap to mark as purchased or not purchased"
        className={`mr-3 h-8 w-8 items-center justify-center rounded-full ${
          item.purchased ? "bg-ink" : "border-2 border-ink bg-white"
        }`}
      >
        {item.purchased && (
          <Text className="text-base font-bold text-white">✓</Text>
        )}
      </Pressable>

      <View className="flex-1">
        <Text
          accessibilityElementsHidden
          importantForAccessibility="no"
          className={`text-lg font-bold ${
            item.purchased ? "text-muted line-through" : "text-ink"
          }`}
        >
          {item.name}
        </Text>
      </View>

      <View
        accessible
        accessibilityLabel={`Quantity ${item.quantity}`}
        className="mr-2 rounded-full bg-sun px-3 py-1"
      >
        <Text className="font-bold text-ink">x{item.quantity}</Text>
      </View>

      <Pressable
        onPress={startEditing}
        accessibilityRole="button"
        accessibilityLabel={`Edit ${item.name}`}
        className="mr-2 h-11 w-11 items-center justify-center rounded-full bg-ink active:opacity-80"
      >
        <Text className="text-base font-bold text-white">✎</Text>
      </Pressable>

      <Pressable
        onPress={handleDelete}
        accessibilityRole="button"
        accessibilityLabel={`Delete ${item.name}`}
        className="h-11 w-11 items-center justify-center rounded-full bg-white active:opacity-80"
      >
        <Text className="text-base font-bold text-danger">✕</Text>
      </Pressable>
    </View>
  );
}