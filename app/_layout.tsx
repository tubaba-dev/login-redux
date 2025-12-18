import { Stack } from "expo-router";
import { useEffect } from "react";
import { Provider, useDispatch, useSelector } from "react-redux";
import { bootstrapAuth, fetchMeThunk } from "../slices/authSlice";
import { AppDispatch, RootState, store } from "../store/store";

function Boot() {
  const dispatch = useDispatch<AppDispatch>();
  const { bootstrapped, token } = useSelector((s: RootState) => s.auth);

  useEffect(() => {
    dispatch(bootstrapAuth());
  }, [dispatch]);

  useEffect(() => {
    if (bootstrapped && token) dispatch(fetchMeThunk());
  }, [bootstrapped, token, dispatch]);

  return (
    <Stack screenOptions={{ headerShown: false }} />
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <Boot />
    </Provider>
  );
}
