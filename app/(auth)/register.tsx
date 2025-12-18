import { Link, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, Text, TextInput, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { clearError, fetchMeThunk, registerThunk } from "../../slices/authSlice";
import { AppDispatch, RootState } from "../../store/store";

export default function Register() {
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

  const onRegister = async () => {
    const result = await dispatch(registerThunk({ email, password }));
    if(registerThunk.fulfilled.match(result)){
      router.push("/login")
    }
  };

  return (
    <View style={{ flex: 1, padding: 16, justifyContent: "center", gap: 10 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Register</Text>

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
        onPress={onRegister}
        disabled={loading}
        style={{
          padding: 12,
          borderRadius: 8,
          alignItems: "center",
          opacity: loading ? 0.6 : 1,
          borderWidth: 1,
        }}
      >
        {loading ? <ActivityIndicator /> : <Text>Create Account</Text>}
      </Pressable>

      <Link href="/login">Already have an account? Login</Link>
    </View>
  );
}
