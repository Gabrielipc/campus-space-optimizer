import { getToken } from "./auth";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? defaultApiBaseUrl();

type ApiOptions = RequestInit & {
  skipAuth?: boolean;
};

export async function apiFetch<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const { skipAuth, headers, ...requestOptions } = options;
  const token = skipAuth ? null : getToken();

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...requestOptions,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  });

  if (!response.ok) {
    throw new Error(await errorMessage(response));
  }

  return response.json() as Promise<T>;
}

async function errorMessage(response: Response) {
  try {
    const body = await response.json();
    return body.message ?? body.error ?? "La solicitud no pudo completarse.";
  } catch {
    return "La solicitud no pudo completarse.";
  }
}

function defaultApiBaseUrl() {
  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");
  return baseUrl === "" ? "" : baseUrl;
}
