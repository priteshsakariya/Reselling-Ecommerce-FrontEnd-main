// integration/pages/register-page.js
import { auth } from "../auth.js";
document.getElementById("registerForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = e.target.name.value.trim();
  const email = e.target.email.value.trim();
  const password = e.target.password.value;
  try {
    await auth.register({ name, email, password });
    location.href = "/account/login.html";
  } catch(err) { 
    document.getElementById("registerError").textContent = err.message;
  }
});