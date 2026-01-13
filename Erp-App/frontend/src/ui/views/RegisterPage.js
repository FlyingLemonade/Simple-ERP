import { useLogin } from "../hooks/useLogin";

export default function RegisterPage() {
  const { login, loading } = useLogin();

  return <button onClick={login}>{loading ? "Loading..." : "Login"}</button>;
}
