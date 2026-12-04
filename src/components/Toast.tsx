import { useEffect } from "react";
import { AccessibilityInfo, Text, View } from "react-native";
import { clearFeedback } from "../store/feedbackSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";

export default function Toast() {
  const dispatch = useAppDispatch();
  const { message, type, id } = useAppSelector((state) => state.feedback);

  useEffect(() => {
    if (!message) return;

    AccessibilityInfo.announceForAccessibility(message);

    const timer = setTimeout(() => {
      dispatch(clearFeedback());
    }, 2500);

    return () => clearTimeout(timer);
  }, [id, message, dispatch]);

  if (!message) return null;

  const isError = type === "error";

  return (
    <View
      pointerEvents="none"
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      className="absolute left-5 right-5 top-2"
    >
      <View
        className={`rounded-2xl px-4 py-3 shadow-lg ${
          isError ? "bg-danger" : "bg-ink"
        }`}
      >
        <Text className="text-base font-bold text-white">
          {isError ? "✕ " : "✓ "}
          {message}
        </Text>
      </View>
    </View>
  );
}