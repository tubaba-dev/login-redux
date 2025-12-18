import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { fetchMeThunk, logoutThunk } from "../../slices/authSlice";
import { AppDispatch, RootState } from "../../store/auth";

export default function Me() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { token, user, loading, error } = useSelector((s: RootState) => s.auth);

  useEffect(() => {
    if (!token) router.replace("/login");
  }, [token, router]);

  useEffect(() => {
    if (token && !user) dispatch(fetchMeThunk());
  }, [token, user, dispatch]);

  const onRefresh = () => dispatch(fetchMeThunk());

  const onLogout = async () => {
    await dispatch(logoutThunk());
    router.replace("/login");
  };

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Me</Text>

      {loading ? <ActivityIndicator /> : null}
      {error ? <Text style={{ color: "crimson" }}>{error}</Text> : null}

      <Text style={{ fontWeight: "700" }}>Raw user object:</Text>
      <Text selectable style={{ borderWidth: 1, padding: 12, borderRadius: 8 }}>
        {user ? JSON.stringify(user, null, 2) : "(no user loaded)"}
      </Text>

      <Pressable onPress={onRefresh} style={{ borderWidth: 1, padding: 12, borderRadius: 8, alignItems: "center" }}>
        <Text>Refresh /me</Text>
      </Pressable>

      <Pressable onPress={onLogout} style={{ borderWidth: 1, padding: 12, borderRadius: 8, alignItems: "center" }}>
        <Text>Logout</Text>
      </Pressable>
    </View>
  );
}
