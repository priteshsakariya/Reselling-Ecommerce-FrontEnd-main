// integration/orders.js
import { API } from "./config.js";
import { api } from "./api.js";
import { cart } from "./cart.js";
import { auth } from "./auth.js";

export const orders = {
  async checkout(extra={}) {
    const user = auth.me() || {};
    const items = cart.items().map(i => ({ product_id: i.id, quantity: i.qty }));
    const body = {
      customer: {
        name: user.name || extra.name || "",
        email: user.email || extra.email || "",
        phone: extra.phone || "",
        address: extra.address || ""
      },
      items,
      total_amount: cart.total()
    };
    const res = await api.post(API.endpoints.checkout, body);
    if (res.status === "success") cart.clear();
    return res;
  }
};