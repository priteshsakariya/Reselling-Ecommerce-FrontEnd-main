// integration/pages/orders-page.js
import { orders } from "../orders.js";

async function init() {
  const container = document.getElementById("orders");
  try {
    const data = await orders.list();
    if (!data.length) { container.innerHTML = "<p>No orders yet.</p>"; return; }
    container.innerHTML = data.map(o => `
      <div class="order-card">
        <div>Order #${o.id} — <strong>${o.status}</strong></div>
        <div>${new Date(o.created_at||o.createdAt).toLocaleString()}</div>
        <div>Total: ${o.total}</div>
        <details><summary>Items</summary>
          ${(o.items||[]).map(i=>`<div>${i.qty} × ${i.product?.name||i.name} — ${i.price}</div>`).join("")}
        </details>
      </div>
    `).join("");
  } catch(e) {
    container.textContent = e.message;
  }
}
init();