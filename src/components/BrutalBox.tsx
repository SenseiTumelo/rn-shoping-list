import { ReactNode } from "react";
import { View } from "react-native";

interface BrutalBoxProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}

export default function BrutalBox({
  children,
  className = "",
  containerClassName = "",
}: BrutalBoxProps) {
  return (
    <View className={`relative pb-1.5 pr-1.5 ${containerClassName}`}>
      <View className="absolute bottom-0 left-1.5 right-0 top-1.5 rounded-lg bg-ink" />
      <View className={`rounded-lg border-4 border-ink bg-white ${className}`}>
        {children}
      </View>
    </View>
  );
}