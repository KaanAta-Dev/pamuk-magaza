/*===== Tüm sayfalarda çalışan kodlar: sepet paneli ve sepet rozeti =====*/

import { getCartCount } from "./cart.js";

const cartToggle = document.querySelector(".cart-toggle");
const cartCountEl = document.querySelector(".cart-toggle__count");

function updateCartCount() {
  const count = getCartCount();
  cartCountEl.textContent = count;
  cartToggle.setAttribute("aria-label", `Sepeti aç, ${count} ürün`);
}

updateCartCount();
document.addEventListener("cart:change", updateCartCount);
window.addEventListener("storage", updateCartCount);
