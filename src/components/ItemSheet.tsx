import { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { OTHER_ID } from "../constants/categories";
import { showFeedback } from "../store/feedbackSlice";
import { useAppDispatch } from "../store/hooks";
import { addItem, deleteItem, editItem } from "../store/shoppingSlice";
import { ShoppingItem } from "../types/shopping";
import { validateItem } from "../utils/validateItem";
import CategoryPicker from "./CategoryPicker";

interface ItemSheetProps {
  visible: boolean;
  mode: "add" | "edit";
  item?: ShoppingItem;
  defaultCategory?: string;
  onClose: () => void;
}

export default function ItemSheet({
  visible,
  mode,
  item,
  defaultCategory,
  onClose,
}: ItemSheetProps) {
  const dispatch = useAppDispatch();
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [category, setCategory] = useState<string>(OTHER_ID);
  const [error, setError] = useState<string | null>(null);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  useEffect(() => {
    if (visible) {
      setName(item?.name ?? "");
      setQuantity(item?.quantity ?? 1);
      setCategory(item?.category ?? defaultCategory ?? OTHER_ID);
      setError(null);
      setConfirmingDelete(false);
    }
  }, [visible, item, defaultCategory]);

  const handleDone = () => {
    const validationError = validateItem(name, String(quantity));
    if (validationError) {
      setError(validationError);
      return;
    }

    const trimmedName = name.trim();

    if (mode === "add") {
      dispatch(addItem(trimmedName, quantity, category));
      dispatch(
        showFeedback({ message: `Added "${trimmedName}" to your list.`, type: "success" })
      );
    } else if (item) {
      dispatch(editItem({ id: item.id, name: trimmedName, quantity, category }));
      dispatch(showFeedback({ message: `Updated "${trimmedName}".`, type: "success" }));
    }

    onClose();
  };

  const handleDelete = () => {
    if (!item) return;
    dispatch(deleteItem(item.id));
    dispatch(showFeedback({ message: `Deleted "${item.name}".`, type: "success" }));
    onClose();
  };

  const decrease = () => setQuantity((q) => Math.max(1, q - 1));
  const increase = () => setQuantity((q) => Math.min(99, q + 1));

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1 justify-end bg-black/40"
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close without saving"
          onPress={onClose}
          className="flex-1"
        />

        <View accessibilityViewIsModal className="rounded-t-[32px] bg-white px-5 pb-8 pt-4">
          {confirmingDelete ? (
            <View className="items-center py-4">
              <Text accessibilityRole="header" className="text-lg font-extrabold text-ink">
                Delete this item?
              </Text>
              <Text className="mt-2 text-center text-base text-muted">
                "{item?.name}" will be removed from your list.
              </Text>

              <View className="mt-6 w-full flex-row">
                <Pressable
                  onPress={() => setConfirmingDelete(false)}
                  accessibilityRole="button"
                  accessibilityLabel="Keep item"
                  className="mr-3 min-h-[48px] flex-1 items-center justify-center rounded-full bg-canvas active:opacity-80"
                >
                  <Text className="font-bold text-ink">Cancel</Text>
                </Pressable>
                <Pressable
                  onPress={handleDelete}
                  accessibilityRole="button"
                  accessibilityLabel={`Delete ${item?.name}`}
                  className="min-h-[48px] flex-1 items-center justify-center rounded-full bg-danger active:opacity-80"
                >
                  <Text className="font-bold text-white">Delete</Text>
                </Pressable>
              </View>
            </View>
          ) : (
            <>
              <View className="mb-5 flex-row items-center justify-between">
                <Pressable
                  onPress={onClose}
                  accessibilityRole="button"
                  accessibilityLabel="Cancel"
                  className="min-h-[44px] min-w-[64px] justify-center"
                >
                  <Text className="font-semibold text-muted">Cancel</Text>
                </Pressable>

                <Text accessibilityRole="header" className="text-lg font-extrabold text-ink">
                  {mode === "add" ? "New item" : "Details"}
                </Text>

                <Pressable
                  onPress={handleDone}
                  accessibilityRole="button"
                  accessibilityLabel="Done"
                  className="min-h-[44px] min-w-[64px] items-end justify-center"
                >
                  <Text className="font-bold text-primary">Done</Text>
                </Pressable>
              </View>

              <Text className="mb-2 text-sm font-semibold text-muted">Item</Text>
              <TextInput
                value={name}
                onChangeText={(text) => {
                  setName(text);
                  setError(null);
                }}
                placeholder="e.g. Tomatoes"
                placeholderTextColor="#6E6E85"
                maxLength={40}
                autoFocus={mode === "add"}
                returnKeyType="done"
                onSubmitEditing={handleDone}
                accessibilityLabel="Item name"
                className="rounded-2xl border-2 border-primary px-4 py-3 text-base font-semibold text-ink"
              />

              {error && (
                <Text accessibilityRole="alert" className="mt-2 font-semibold text-danger">
                  {error}
                </Text>
              )}

              <Text className="mb-2 mt-4 text-sm font-semibold text-muted">Quantity</Text>
              <View className="flex-row items-center rounded-2xl bg-canvas p-1">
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

              <Text className="mb-2 mt-4 text-sm font-semibold text-muted">Category</Text>
              <CategoryPicker value={category} onChange={setCategory} />

              {mode === "edit" && (
                <Pressable
                  onPress={() => setConfirmingDelete(true)}
                  accessibilityRole="button"
                  accessibilityLabel={`Delete ${item?.name}`}
                  className="mt-3 min-h-[44px] items-center justify-center"
                >
                  <Text className="font-bold text-danger">Delete item</Text>
                </Pressable>
              )}
            </>
          )}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}