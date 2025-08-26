// integration/pages/login-page.js
import { auth } from "../auth.js";

const form = document.getElementById("loginForm");
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = e.target.email?.value.trim();
    const name = e.target.name?.value.trim() || "";
    try {
      await auth.login({ email, name });
      location.href = "/";
    } catch(err) {
      const el = document.getElementById("loginError");
      if (el) el.textContent = err.message;
      else alert(err.message);
    }
  });
}