/*===== Tüm sayfalarda çalışan kodlar: sepet paneli ve sepet rozeti =====*/

import {
  getCartCount,
  getCartLines,
  calculateTotals,
  updateQuantity,
  MAX_QUANTITY,
  FREE_SHIPPING_LIMIT,
} from "./cart.js";
import { getProducts } from "./products.js";
import { formatPrice } from "./ui.js";

const cartToggle = document.querySelector(".cart-toggle");
const cartCountEl = document.querySelector(".cart-toggle__count");
const cartPanel = document.querySelector(".cart-panel");
const cartClose = document.querySelector(".cart-panel__close");
const cartList = document.querySelector(".cart-list");
const cartEmpty = document.querySelector(".cart-empty");
const cartEmptyBtn = document.querySelector(".cart-empty__btn");
const cartFooter = document.querySelector(".cart-panel__footer");
const shippingText = document.querySelector(".cart-shipping");
const shippingFill = document.querySelector(".cart-shipping__fill");
const subtotalEl = document.querySelector(".cart-summary__subtotal");
const shippingEl = document.querySelector(".cart-summary__shipping");
const totalEl = document.querySelector(".cart-summary__total");

let products = [];

function updateCartCount() {
  const count = getCartCount();
  cartCountEl.textContent = count;
  cartToggle.setAttribute("aria-label", `Sepeti aç, ${count} ürün`);
}

updateCartCount();
function handleCartChange() {
  updateCartCount();
  renderCart();
}

loadProducts();
document.addEventListener("cart:change", handleCartChange);
window.addEventListener("storage", handleCartChange);

function createCartItem(line) {
  const { product, size, quantity } = line;
  const decreaseLabel = quantity === 1 ? "Sepetten çıkar" : "Azalt";
  const isMax = quantity >= MAX_QUANTITY;

  return `
    <li class="cart-item">
      <img class="cart-item__image" src="${product.image}" alt="" width="800" height="1000" />
      <div class="cart-item__info">
        <p class="cart-item__name">${product.name}</p>
        <p class="cart-item__meta">${product.color} · ${size}</p>
        <p class="cart-item__price">${formatPrice(product.price * quantity)}</p>
      </div>
      <div class="quantity" role="group" aria-label="${product.name} adedi">
        <button type="button" class="quantity__btn" data-action="decrease" data-id="${product.id}" data-size="${size}" aria-label="${decreaseLabel}">−</button>
        <span class="quantity__value">${quantity}</span>
        <button type="button" class="quantity__btn" data-action="increase" data-id="${product.id}" data-size="${size}" aria-label="Artır" aria-disabled="${isMax}">+</button>
      </div>
    </li>
  `;
}

function renderCart() {
  const lines = getCartLines(products);
  const isEmpty = lines.length === 0;

  cartList.innerHTML = lines.map(createCartItem).join("");
  cartEmpty.hidden = !isEmpty;
  cartFooter.hidden = isEmpty;

  if (isEmpty) return;

  const { subtotal, shipping, total } = calculateTotals(lines);
  const remaining = FREE_SHIPPING_LIMIT - subtotal;

  subtotalEl.textContent = formatPrice(subtotal);
  shippingEl.textContent = shipping === 0 ? "Ücretsiz" : formatPrice(shipping);
  totalEl.textContent = formatPrice(total);

  shippingText.innerHTML =
    remaining > 0
      ? `Ücretsiz kargo için <strong>${formatPrice(remaining)}</strong> daha ekleyin.`
      : "Kargonuz ücretsiz! 🎉";
  shippingFill.style.width = `${Math.min(subtotal / FREE_SHIPPING_LIMIT, 1) * 100}%`;
}

async function loadProducts() {
  try {
    products = await getProducts();
    renderCart();
  } catch (error) {
    console.error(error);
  }
}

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

cartEmptyBtn.addEventListener("click", () => {
  cartPanel.close();
});

function restoreFocus(id, size, action) {
  const sameButton = cartList.querySelector(
    `.quantity__btn[data-id="${id}"][data-size="${size}"][data-action="${action}"]`,
  );

  (sameButton ?? cartClose).focus();
}

cartList.addEventListener("click", (event) => {
  const button = event.target.closest(".quantity__btn");
  if (!button || button.getAttribute("aria-disabled") === "true") return;

  const id = Number(button.dataset.id);
  const { size, action } = button.dataset;
  const line = getCartLines(products).find(
    (entry) => entry.id === id && entry.size === size,
  );
  const change = action === "increase" ? 1 : -1;

  updateQuantity(id, size, line.quantity + change);
  restoreFocus(id, size, action);
});
