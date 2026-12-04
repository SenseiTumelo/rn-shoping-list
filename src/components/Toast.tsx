import { useEffect } from "react";
import { clearFeedback } from "../store/feedbackSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import BrutalBox from "./BrutalBox";
import { AccessibilityInfo, Text, View } from "react-native";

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
      <BrutalBox className={`p-3 ${isError ? "bg-brand-red" : "bg-brand-green"}`}>
        <Text className="text-base font-extrabold text-ink">
          {isError ? "✕ " : "✓ "}
          {message}
        </Text>
      </BrutalBox>
    </View>
  );
}