import { Login } from "../logic/login.js";
import { authRepo } from "../data/auth.js";

export function useLogin(repo = authRepo()) {
  const handleLogin = (email, password) => Login(email, password, repo);

  return { handleLogin };
}
