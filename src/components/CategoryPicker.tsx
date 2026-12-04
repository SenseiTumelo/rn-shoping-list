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
            className={`mb-2 mr-2 min-h-[44px] justify-center border-4 border-ink px-3 ${
              selected ? category.bgClass : "bg-white"
            }`}
          >
            <Text
              className={`text-ink ${selected ? "font-extrabold" : "font-bold"}`}
            >
              {selected ? "✓ " : ""}
              {category.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}