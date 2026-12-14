/*===== Ana sayfa: ürünleri listeler, filtreler ve sıralar =====*/

import { getProducts } from "./products.js";
import { createProductCard, getDiscount } from "./ui.js";
import { addToCart } from "./cart.js";

const statusEl = document.querySelector(".status");
const gridEl = document.querySelector(".product-grid");

const filtersEl = document.querySelector(".filters");
const sortSelect = document.querySelector("#sort-select");
const countEl = document.querySelector(".shop__count");
const announcerEl = document.querySelector("#cart-announcer");

let allProducts = [];
const state = {
  category: "tumu",
  sort: "onerilen",
};

const sorters = {
  onerilen: () => 0,
  "fiyat-artan": (a, b) => a.price - b.price,
  "fiyat-azalan": (a, b) => b.price - a.price,
  indirim: (a, b) => getDiscount(b) - getDiscount(a),
  yeni: (a, b) => Number(b.isNew) - Number(a.isNew),
};

function renderProducts(list) {
  gridEl.innerHTML = list.map(createProductCard).join("");
}

function applyFilters() {
  const filtered = allProducts.filter(
    (product) =>
      state.category === "tumu" || product.category === state.category,
  );
  const sorted = filtered.toSorted(sorters[state.sort]);

  renderProducts(sorted);
  countEl.textContent = `${sorted.length} ürün`;
}

function showAdded(button, product) {
  button.textContent = "Eklendi ✓";
  announcerEl.textContent = `${product.name} sepete eklendi.`;

  setTimeout(() => {
    button.textContent = "Sepete ekle";
  }, 1500);
}

async function init() {
  statusEl.textContent = "Ürünler yükleniyor...";
  statusEl.classList.remove("status--error");

  try {
    const products = await getProducts();
    statusEl.textContent = "";
    allProducts = products;
    applyFilters();
  } catch (error) {
    statusEl.textContent =
      "Ürünler yüklenemedi. Bağlantınızı kontrol edip tekrar deneyin.";
    statusEl.classList.add("status--error");

    const retryBtn = document.createElement("button");
    retryBtn.type = "button";
    retryBtn.className = "btn";
    retryBtn.textContent = "Tekrar dene";
    retryBtn.addEventListener("click", init);
    statusEl.append(" ", retryBtn);
    console.error(error);
  }
}

filtersEl.addEventListener("click", (event) => {
  const button = event.target.closest(".filters__btn");
  if (!button) return;

  for (const btn of filtersEl.querySelectorAll(".filters__btn")) {
    btn.setAttribute("aria-pressed", String(btn === button));
  }

  state.category = button.dataset.category;
  applyFilters();
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  applyFilters();
});

gridEl.addEventListener("click", (event) => {
  const button = event.target.closest("button.product-card__add");
  if (!button) return;

  const product = allProducts.find(
    (entry) => entry.id === Number(button.dataset.id),
  );

  addToCart(product.id, product.sizes[0]);
  showAdded(button, product);
});

init();
