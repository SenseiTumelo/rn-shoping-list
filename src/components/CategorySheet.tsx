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
import { EMOJI_CHOICES } from "../constants/categories";
import {
  addCategory,
  deleteCategory,
  editCategory,
} from "../store/categoriesSlice";
import { showFeedback } from "../store/feedbackSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { Category } from "../types/shopping";
import { validateCategory } from "../utils/validateCategory";

interface CategorySheetProps {
  visible: boolean;
  mode: "add" | "edit";
  category?: Category;
  itemCount: number;
  onClose: () => void;
}

export default function CategorySheet({
  visible,
  mode,
  category,
  itemCount,
  onClose,
}: CategorySheetProps) {
  const dispatch = useAppDispatch();
  const categories = useAppSelector((state) => state.categories.items);
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState(EMOJI_CHOICES[0]);
  const [error, setError] = useState<string | null>(null);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  useEffect(() => {
    if (visible) {
      setName(category?.name ?? "");
      setEmoji(category?.emoji ?? EMOJI_CHOICES[0]);
      setError(null);
      setConfirmingDelete(false);
    }
  }, [visible, category]);

  const handleDone = () => {
    const existingNames = categories
      .filter((c) => c.id !== category?.id)
      .map((c) => c.name);

    const validationError = validateCategory(name, existingNames);
    if (validationError) {
      setError(validationError);
      return;
    }

    const trimmedName = name.trim();

    if (mode === "add") {
      dispatch(addCategory(trimmedName, emoji));
      dispatch(
        showFeedback({ message: `Added category "${trimmedName}".`, type: "success" })
      );
    } else if (category) {
      dispatch(editCategory({ id: category.id, name: trimmedName, emoji }));
      dispatch(
        showFeedback({ message: `Updated category "${trimmedName}".`, type: "success" })
      );
    }

    onClose();
  };

  const handleDelete = () => {
    if (!category) return;
    dispatch(deleteCategory(category.id));
    dispatch(
      showFeedback({ message: `Deleted category "${category.name}".`, type: "success" })
    );
    onClose();
  };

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
                Delete this category?
              </Text>
              <Text className="mt-2 text-center text-base text-muted">
                {itemCount > 0
                  ? `"${category?.name}" has ${itemCount} ${
                      itemCount === 1 ? "item" : "items"
                    }. They will be moved to "Other".`
                  : `"${category?.name}" is empty and will be removed.`}
              </Text>

              <View className="mt-6 w-full flex-row">
                <Pressable
                  onPress={() => setConfirmingDelete(false)}
                  accessibilityRole="button"
                  accessibilityLabel="Keep category"
                  className="mr-3 min-h-[48px] flex-1 items-center justify-center rounded-full bg-canvas active:opacity-80"
                >
                  <Text className="font-bold text-ink">Cancel</Text>
                </Pressable>
                <Pressable
                  onPress={handleDelete}
                  accessibilityRole="button"
                  accessibilityLabel={`Delete category ${category?.name}`}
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
                  {mode === "add" ? "New category" : "Edit category"}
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

              <Text className="mb-2 text-sm font-semibold text-muted">Name</Text>
              <TextInput
                value={name}
                onChangeText={(text) => {
                  setName(text);
                  setError(null);
                }}
                placeholder="e.g. Snacks"
                placeholderTextColor="#6E6E85"
                maxLength={20}
                autoFocus={mode === "add"}
                returnKeyType="done"
                onSubmitEditing={handleDone}
                accessibilityLabel="Category name"
                className="rounded-2xl border-2 border-primary px-4 py-3 text-base font-semibold text-ink"
              />

              {error && (
                <Text accessibilityRole="alert" className="mt-2 font-semibold text-danger">
                  {error}
                </Text>
              )}

              <Text className="mb-2 mt-4 text-sm font-semibold text-muted">Icon</Text>
              <View accessibilityRole="radiogroup" className="flex-row flex-wrap">
                {EMOJI_CHOICES.map((choice) => {
                  const selected = choice === emoji;

                  return (
                    <Pressable
                      key={choice}
                      onPress={() => setEmoji(choice)}
                      accessibilityRole="radio"
                      accessibilityState={{ selected }}
                      accessibilityLabel={`Icon ${choice}`}
                      className={`mb-2 mr-2 h-11 w-11 items-center justify-center rounded-full ${
                        selected
                          ? "border-2 border-primary bg-primary-light"
                          : "bg-canvas"
                      }`}
                    >
                      <Text className="text-xl">{choice}</Text>
                    </Pressable>
                  );
                })}
              </View>

              {mode === "edit" && (
                <Pressable
                  onPress={() => setConfirmingDelete(true)}
                  accessibilityRole="button"
                  accessibilityLabel={`Delete category ${category?.name}`}
                  className="mt-2 min-h-[44px] items-center justify-center"
                >
                  <Text className="font-bold text-danger">Delete category</Text>
                </Pressable>
              )}
            </>
          )}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}