// integration/config.js — configured for your PHP API
export const API = {
  // Change this to your actual domain or localhost path
  BASE_URL: "http://localhost/ecommerce-admin-panel-main",
  endpoints: {
    login: "/api/auth_login.php",        // POST { email, name }
    products: "/api/products.php",       // GET (optional ?category=ID)
    product: (id) => `/api/products.php?id=${id}`,

    categories: "/api/categories.php",   // GET
    cartAdd: "/api/cart_add.php",        // POST { product_id, quantity }
    coupons: (code) => `/api/coupons.php?code=${encodeURIComponent(code)}`, // GET

    checkout: "/api/orders_create.php"   // POST { customer, items, total_amount }
    // Note: No orders list endpoint provided yet
  },
  storageKeys: {
    user: "auth_user",
    cart: "cart_items"
  }
};