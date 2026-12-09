import { Pressable, Text, View } from "react-native";
import { useAppSelector } from "../store/hooks";

interface CategoryPickerProps {
  value: string;
  onChange: (id: string) => void;
}

export default function CategoryPicker({ value, onChange }: CategoryPickerProps) {
  const categories = useAppSelector((state) => state.categories.items);

  return (
    <View accessibilityRole="radiogroup" className="flex-row flex-wrap">
      {categories.map((category) => {
        const selected = category.id === value;

        return (
          <Pressable
            key={category.id}
            onPress={() => onChange(category.id)}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            accessibilityLabel={category.name}
            className={`mb-2 mr-2 min-h-[44px] flex-row items-center justify-center rounded-full px-4 ${
              selected ? "bg-primary" : "bg-canvas"
            }`}
          >
            <Text className="mr-1">{category.emoji}</Text>
            <Text
              className={`font-bold ${selected ? "text-white" : "text-ink"}`}
            >
              {category.name}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}