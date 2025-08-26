// integration/api.js
import { API } from "./config.js";

async function request(path, options = {}) {
  const url = path.startsWith("http") ? path : API.BASE_URL + path;
  const headers = { "Content-Type": "application/json", ...(options.headers||{}) };
  const res = await fetch(url, { ...options, headers });
  const isJSON = res.headers.get("content-type")?.includes("application/json");
  const data = isJSON ? await res.json() : await res.text();
  if (!res.ok || (isJSON && data?.status==="error")) {
    const message = (data && (data.message || data.error)) || res.statusText;
    throw new Error(message);
  }
  return data;
}

export const api = {
  get: (p) => request(p, { method: "GET" }),
  post: (p, body) => request(p, { method: "POST", body: JSON.stringify(body) }),
  put: (p, body) => request(p, { method: "PUT", body: JSON.stringify(body) }),
  del: (p) => request(p, { method: "DELETE" })
};