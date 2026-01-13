export function authRepo() {
  return {
    async login(email, password) {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        throw new Error("Wrong email or password!");
      }

      return res.json();
    },
  };
}
