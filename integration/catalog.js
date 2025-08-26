// integration/catalog.js
import { API } from "./config.js";
import { api } from "./api.js";

export const catalog = {
  categories() { return api.get(API.endpoints.categories).then(r => r.data || r); },
  products(params={}) {
    const q = new URLSearchParams(params).toString();
    const path = q ? `${API.endpoints.products}?${q}` : API.endpoints.products;
    return api.get(path).then(r => r.data || r);
  },
  product(id) { return api.get(API.endpoints.product(id)).then(r => r.data || r); }
};