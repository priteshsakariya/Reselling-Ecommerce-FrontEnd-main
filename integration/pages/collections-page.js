// integration/pages/collections-page.js
import { renderCategories, renderProducts, renderMiniCart } from "../dom-wiring.js";

// read category param
const params = Object.fromEntries(new URLSearchParams(location.search));
renderCategories("#categories");
renderProducts("#products", params);
renderMiniCart();