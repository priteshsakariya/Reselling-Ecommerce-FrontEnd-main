// integration/pages/cart-page.js
import { renderCart, renderMiniCart } from "../dom-wiring.js";

renderCart("#cart-items");
renderMiniCart();
document.querySelector("[data-action='checkout']")?.addEventListener("click", (e)=>{
  e.preventDefault();
  // dom-wiring has a global handler too, but we call click action for safety
  const evt = new Event("click", { bubbles: true });
  e.target.setAttribute("data-action","checkout");
  e.target.dispatchEvent(evt);
});