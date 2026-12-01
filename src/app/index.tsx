import { Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-cream p-6">
      <View className="rounded-lg border-4 border-ink bg-brand-yellow p-5">
        <Text className="text-2xl font-extrabold text-ink">
          Shopping List
        </Text>
      </View>
    </View>
  );
}