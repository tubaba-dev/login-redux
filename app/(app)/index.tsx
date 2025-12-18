import React, { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { addByAmount, decrement, increment, reset } from "../../slices/counterSlice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";

export default function Home() {
  const value = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  const [amountText, setAmountText] = useState<string>("5");

  const amount = useMemo(() => {
    const n = Number(amountText);
    return Number.isFinite(n) ? n : 0;
  }, [amountText]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>expo-router + Redux Toolkit (TS)</Text>
      <Text style={styles.value}>{value}</Text>

      <View style={styles.row}>
        <Pressable style={styles.button} onPress={() => dispatch(decrement())}>
          <Text style={styles.buttonText}>-1</Text>
        </Pressable>

        <Pressable style={styles.button} onPress={() => dispatch(increment())}>
          <Text style={styles.buttonText}>+1</Text>
        </Pressable>

        <Pressable style={styles.buttonSecondary} onPress={() => dispatch(reset())}>
          <Text style={styles.buttonText}>Reset</Text>
        </Pressable>
      </View>

      <View style={styles.row}>
        <TextInput
          style={styles.input}
          value={amountText}
          onChangeText={setAmountText}
          keyboardType="numeric"
          placeholder="Amount"
        />
        <Pressable style={styles.button} onPress={() => dispatch(addByAmount(amount))}>
          <Text style={styles.buttonText}>Add</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 12 },
  value: { fontSize: 52, fontWeight: "800", marginBottom: 16 },
  row: { flexDirection: "row", gap: 10, alignItems: "center", marginTop: 10 },
  button: { borderWidth: 1, borderRadius: 10, paddingVertical: 10, paddingHorizontal: 14, minWidth: 70, alignItems: "center" },
  buttonSecondary: { borderWidth: 1, borderRadius: 10, paddingVertical: 10, paddingHorizontal: 14, minWidth: 90, alignItems: "center", opacity: 0.8 },
  buttonText: { fontSize: 16, fontWeight: "600" },
  input: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, minWidth: 120, textAlign: "center" },
});
