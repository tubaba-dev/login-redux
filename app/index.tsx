import { Redirect } from "expo-router";
import { useSelector } from "react-redux";
import { RootState } from "../store/auth";

export default function Index() {
  const { bootstrapped, token } = useSelector((s: RootState) => s.auth);

  if (!bootstrapped) return null;

  return token ? <Redirect href="/me" /> : <Redirect href="/login" />;
}
