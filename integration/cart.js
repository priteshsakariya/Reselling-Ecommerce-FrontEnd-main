// integration/cart.js
import { API } from "./config.js";
import { api } from "./api.js";

function readCart() {
  try { return JSON.parse(localStorage.getItem(API.storageKeys.cart) || "[]"); }
  catch { return []; }
}
function writeCart(items) {
  localStorage.setItem(API.storageKeys.cart, JSON.stringify(items));
}

export const cart = {
  items: readCart,
  add(product, qty=1) {
    const items = readCart();
    const idx = items.findIndex(i => i.id === product.id);
    if (idx>=0) items[idx].qty += qty;
    else items.push({ id: product.id, name: product.name, price: +product.base_price || +product.price || 0, image: product.image, qty });
    writeCart(items);
    // optional server sync per item
    try { api.post(API.endpoints.cartAdd, { product_id: product.id, quantity: qty }); } catch {}
    return items;
  },
  update(id, qty) {
    const items = readCart().map(i => i.id===id ? { ...i, qty } : i).filter(i => i.qty>0);
    writeCart(items);
    return items;
  },
  remove(id) {
    const items = readCart().filter(i => i.id!==id);
    writeCart(items);
    return items;
  },
  clear() { writeCart([]); },
  total() { return readCart().reduce((s,i)=>s+(+i.price)*i.qty, 0); }
};