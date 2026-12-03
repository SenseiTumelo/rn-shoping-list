import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type FeedbackType = "success" | "error";

interface FeedbackState {
  message: string | null;
  type: FeedbackType;
  id: number;
}

const initialState: FeedbackState = {
  message: null,
  type: "success",
  id: 0,
};

const feedbackSlice = createSlice({
  name: "feedback",
  initialState,
  reducers: {
    showFeedback(
      state,
      action: PayloadAction<{ message: string; type: FeedbackType }>
    ) {
      state.message = action.payload.message;
      state.type = action.payload.type;
      state.id += 1;
    },
    clearFeedback(state) {
      state.message = null;
    },
  },
});

export const { showFeedback, clearFeedback } = feedbackSlice.actions;

export default feedbackSlice.reducer;