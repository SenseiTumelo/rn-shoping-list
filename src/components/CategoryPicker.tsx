import { Pressable, Text, View } from "react-native";
import { CATEGORIES } from "../constants/categories";
import { CategoryId } from "../types/shopping";

interface CategoryPickerProps {
  value: CategoryId;
  onChange: (id: CategoryId) => void;
}

export default function CategoryPicker({ value, onChange }: CategoryPickerProps) {
  return (
    <View accessibilityRole="radiogroup" className="flex-row flex-wrap">
      {CATEGORIES.map((category) => {
        const selected = category.id === value;

        return (
          <Pressable
            key={category.id}
            onPress={() => onChange(category.id)}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            accessibilityLabel={category.label}
            className={`mb-2 mr-2 min-h-[44px] flex-row items-center justify-center rounded-full px-4 ${
              selected ? "bg-primary" : "bg-canvas"
            }`}
          >
            <Text className="mr-1">{category.emoji}</Text>
            <Text
              className={`font-bold ${selected ? "text-white" : "text-ink"}`}
            >
              {category.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}