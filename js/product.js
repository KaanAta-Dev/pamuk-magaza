/*===== Ürün sayfası: adresteki id'ye göre tek bir ürünü gösterir =====*/

import { getProducts } from "./products.js";
import { createPrice, getDiscount, showAdded } from "./ui.js";
import { addToCart } from "./cart.js";

const statusEl = document.querySelector(".status");
const productEl = document.querySelector(".product");

const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

let product = null;

function createSizePicker(sizes) {
  if (sizes.length === 1) return "";

  const options = sizes
    .map(
      (size) => `
        <label class="size-picker__option">
          <input type="radio" name="size" value="${size}" class="size-picker__input" />
          <span class="size-picker__label">${size}</span>
        </label>
      `,
    )
    .join("");

  return `
    <fieldset class="size-picker">
      <legend class="size-picker__legend">Beden</legend>
      <div class="size-picker__options">${options}</div>
    </fieldset>
  `;
}

function createProduct(item) {
  const discount = getDiscount(item);
  const badge =
    discount > 0
      ? `<span class="badge badge--sale">%${discount} indirim</span>`
      : "";
  const details = item.details.map((detail) => `<li>${detail}</li>`).join("");

  return `
    <div class="product__gallery">
      <img
        class="product__image"
        src="${item.image}"
        alt="${item.imageAlt}"
        width="800"
        height="1000"
        fetchpriority="high"
      />
    </div>
    <div class="product__info">
      <p class="product__meta">${item.categoryName} · ${item.color}</p>
      <h1 class="product__title">${item.name}</h1>
      <p class="product__price">${createPrice(item)}${badge}</p>
      <p class="product__description">${item.description}</p>
      ${createSizePicker(item.sizes)}
      <button type="button" class="btn product__add">Sepete ekle</button>
      <p class="product__error" aria-live="polite"></p>
      <h2 class="product__subtitle">Ürün özellikleri</h2>
      <ul class="product__details">${details}</ul>
    </div>
  `;
}

async function init() {
  try {
    const products = await getProducts();
    product = products.find((entry) => entry.id === id);

    if (!product) {
      statusEl.textContent = "Aradığınız ürün bulunamadı.";
      document.title = "Ürün bulunamadı | Pamuk";
      return;
    }

    statusEl.textContent = "";
    productEl.innerHTML = createProduct(product);

    document.title = `${product.name} (${product.color}) | Pamuk`;
    document
      .querySelector('meta[name="description"]')
      .setAttribute("content", product.description);
  } catch (error) {
    statusEl.textContent =
      "Ürün yüklenemedi. Bağlantınızı kontrol edip sayfayı yenileyin.";
    statusEl.classList.add("status--error");
    console.error(error);
  }
}

function getSelectedSize() {
  if (product.sizes.length === 1) return product.sizes[0];
  return productEl.querySelector(".size-picker__input:checked")?.value;
}

productEl.addEventListener("click", (event) => {
  const button = event.target.closest(".product__add");
  if (!button) return;

  const size = getSelectedSize();

  if (!size) {
    productEl.querySelector(".product__error").textContent =
      "Lütfen önce bir beden seçin.";
    productEl.querySelector(".size-picker__input").focus();
    return;
  }

  addToCart(product.id, size);
  showAdded(button, product);
});

productEl.addEventListener("change", () => {
  productEl.querySelector(".product__error").textContent = "";
});

init();
