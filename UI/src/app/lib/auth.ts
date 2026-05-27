import { apiFetch } from "./api";

const TOKEN_KEY = "scso.jwt";

type AuthResponse = {
  token: string;
};

export function getToken() {
  return window.sessionStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  window.sessionStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  window.sessionStorage.removeItem(TOKEN_KEY);
}

export async function login(email: string, password: string) {
  const response = await apiFetch<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
    skipAuth: true,
  });

  if (!response.token) {
    throw new Error("El servidor no devolvio un token de acceso.");
  }

  setToken(response.token);
  return response.token;
}
