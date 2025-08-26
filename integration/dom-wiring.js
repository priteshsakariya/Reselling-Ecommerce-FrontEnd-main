// integration/dom-wiring.js
import { auth } from "./auth.js";
import { catalog } from "./catalog.js";
import { cart } from "./cart.js";
import { orders } from "./orders.js";

// Utility to mount simple components by data-action attributes
document.addEventListener("click", async (e) => {
  const action = e.target.closest("[data-action]")?.dataset.action;
  if (!action) return;
  try {
    if (action==="logout") auth.logout();
    if (action==="add-to-cart") {
      const el = e.target.closest("[data-product]");
      const product = JSON.parse(el.dataset.product);
      cart.add(product, parseInt(el.dataset.qty||"1",10));
      renderMiniCart();
    }
    if (action==="checkout") {
      const res = await orders.checkout({});
      alert("Order placed #" + (res.id || ""));
      location.href = "/orders.html";
    }
  } catch(err) { alert(err.message); }
});

// Render helpers
export async function renderCategories(selector="#categories") {
  const container = document.querySelector(selector);
  if (!container) return;
  const data = await catalog.categories();
  container.innerHTML = data.map(c => `<a href="products.html?category=${c.id}" class="category">${c.name}</a>`).join("");
}

export async function renderProducts(selector="#products", params={}) {
  const container = document.querySelector(selector);
  if (!container) return;
  const data = await catalog.products(params);
  container.innerHTML = data.map(p => `
    <div class="product-card" data-product='${JSON.stringify(p)}'>
      <img src="${p.image}" alt="${p.name}"/>
      <h3>${p.name}</h3>
      <p>${p.price}</p>
      <button class="btn" data-action="add-to-cart">Add to Cart</button>
    </div>`).join("");
}

export function renderCart(selector="#cart-items") {
  const container = document.querySelector(selector);
  if (!container) return;
  const items = cart.items();
  container.innerHTML = items.length ? items.map(i => `
    <div class="cart-row">
      <span>${i.name}</span>
      <input type="number" min="1" value="${i.qty}" data-id="${i.id}" class="qty-input"/>
      <span>${(i.price*i.qty).toFixed(2)}</span>
      <button data-remove="${i.id}">×</button>
    </div>`).join("") : "<p>Your cart is empty.</p>";
  const totalEl = document.querySelector("[data-cart-total]");
  if (totalEl) totalEl.textContent = cart.total().toFixed(2);

  container.querySelectorAll(".qty-input").forEach(inp=>{
    inp.addEventListener("change", () => {
      cart.update(parseInt(inp.dataset.id,10), parseInt(inp.value,10));
      renderCart(selector);
    });
  });
  container.querySelectorAll("[data-remove]").forEach(btn=>{
    btn.addEventListener("click", () => {
      cart.remove(parseInt(btn.dataset.remove,10));
      renderCart(selector);
    });
  });
}

export function renderMiniCart(selector="#mini-cart-count") {
  const el = document.querySelector(selector);
  if (el) el.textContent = cart.items().reduce((s,i)=>s+i.qty,0);
}