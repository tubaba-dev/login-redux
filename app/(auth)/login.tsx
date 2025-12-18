import { Link, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, Text, TextInput, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { clearError, fetchMeThunk, loginThunk } from "../../slices/authSlice";
import { AppDispatch, RootState } from "../../store/auth";

export default function Login() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { loading, error, token } = useSelector((s: RootState) => s.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  useEffect(() => {
    if (token) {
      dispatch(fetchMeThunk());
      router.replace("/(tabs)/me");
    }
  }, [token, dispatch, router]);

  const onLogin = async () => {
    await dispatch(loginThunk({ email, password }));
  };

  return (
    <View style={{ flex: 1, padding: 16, justifyContent: "center", gap: 10 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Login</Text>

      {error ? <Text style={{ color: "crimson" }}>{error}</Text> : null}

      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        style={{ borderWidth: 1, padding: 12, borderRadius: 8 }}
      />
      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="Password"
        secureTextEntry
        style={{ borderWidth: 1, padding: 12, borderRadius: 8 }}
      />

      <Pressable
        onPress={onLogin}
        disabled={loading}
        style={{
          padding: 12,
          borderRadius: 8,
          alignItems: "center",
          opacity: loading ? 0.6 : 1,
          borderWidth: 1,
        }}
      >
        {loading ? <ActivityIndicator /> : <Text>Sign In</Text>}
      </Pressable>

      <Link href="/register">No account? Register</Link>
    </View>
  );
}
