import { combineReducers, configureStore } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from "redux-persist";
import feedbackReducer from "./feedbackSlice";
import shoppingReducer from "./shoppingSlice";
import categoriesReducer from "./categoriesSlice";

const rootReducer = combineReducers({
  shopping: shoppingReducer,
  categories: categoriesReducer,
  feedback: feedbackReducer,
});

const persistConfig = {
  key: "root",
  storage: AsyncStorage,
  whitelist: ["shopping", "categories"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;