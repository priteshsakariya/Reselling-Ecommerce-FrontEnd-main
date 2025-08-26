// integration/auth.js
import { API } from "./config.js";
import { api } from "./api.js";

export const auth = {
  async login({ email, name }) {
    const res = await api.post(API.endpoints.login, { email, name });
    // Expect { status: "success", customer: {...} }
    if (res.customer) localStorage.setItem(API.storageKeys.user, JSON.stringify(res.customer));
    return res.customer;
  },
  me() {
    try { return JSON.parse(localStorage.getItem(API.storageKeys.user)||"null"); }
    catch { return null; }
  },
  logout() { localStorage.removeItem(API.storageKeys.user); location.reload(); },
  isLoggedIn() { return !!auth.me(); }
};