/*===== Tüm sayfalarda çalışan kodlar: sepet paneli ve sepet rozeti =====*/

import { getCartCount } from "./cart.js";

const cartToggle = document.querySelector(".cart-toggle");
const cartCountEl = document.querySelector(".cart-toggle__count");
const cartPanel = document.querySelector(".cart-panel");
const cartClose = document.querySelector(".cart-panel__close");

function updateCartCount() {
  const count = getCartCount();
  cartCountEl.textContent = count;
  cartToggle.setAttribute("aria-label", `Sepeti aç, ${count} ürün`);
}

updateCartCount();
document.addEventListener("cart:change", updateCartCount);
window.addEventListener("storage", updateCartCount);

cartToggle.addEventListener("click", () => {
  cartPanel.showModal();
});

cartClose.addEventListener("click", () => {
  cartPanel.close();
});

cartPanel.addEventListener("click", (event) => {
  if (event.target === cartPanel) {
    cartPanel.close();
  }
});
