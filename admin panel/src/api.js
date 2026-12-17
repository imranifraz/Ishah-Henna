export const API = (import.meta.env.VITE_API_URL || "http://localhost:4000").replace(/\/$/, "");
export const SITE = (import.meta.env.VITE_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

const KEY = "ishah-admin-token";
export const getToken = () => localStorage.getItem(KEY) || "";
export const setToken = (t) => (t ? localStorage.setItem(KEY, t) : localStorage.removeItem(KEY));

export class AuthError extends Error {}

async function call(path, opts = {}) {
  let res;
  try {
    res = await fetch(API + path, {
      ...opts,
      headers: {
        ...(opts.body && !(opts.body instanceof FormData) ? { "Content-Type": "application/json" } : {}),
        ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
      },
    });
  } catch {
    throw new Error("Cannot reach the Backend. Is it running (npm run dev in /Backend)?");
  }
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && path !== "/api/auth/login") throw new AuthError(data.error || "Please log in");
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export const login = (password) => call("/api/auth/login", { method: "POST", body: JSON.stringify({ password }) });
export const check = () => call("/api/auth/check");
export const getContent = () => call("/api/content");
export const saveContent = (doc) => call("/api/content", { method: "PUT", body: JSON.stringify(doc) });
export const resetContent = () => call("/api/content/reset", { method: "POST" });
export const uploadImage = (file) => {
  const f = new FormData();
  f.append("file", file);
  return call("/api/upload", { method: "POST", body: f });
};

// Image paths: "/uploads/..." live on the Backend, "/images/..." ship with the website.
export const previewUrl = (p) => (!p ? "" : /^https?:/.test(p) ? p : p.startsWith("/uploads/") ? API + p : SITE + p);
