export function Login(email, password, authRepo) {
  if (!email || !password) {
    throw new Error("Email dan password tidak boleh kosong!");
  }
  return authRepo.login(email, password);
}
