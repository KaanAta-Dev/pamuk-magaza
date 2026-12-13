/*===== Ana sayfa: ürünleri listeler, filtreler ve sıralar =====*/

import { getProducts } from "./products.js";
import { createProductCard } from "./ui.js";

const statusEl = document.querySelector(".status");
const gridEl = document.querySelector(".product-grid");

function renderProducts(list) {
  gridEl.innerHTML = list.map(createProductCard).join("");
}

async function init() {
  statusEl.textContent = "Ürünler yükleniyor...";
  statusEl.classList.remove("status--error");

  try {
    const products = await getProducts();
    statusEl.textContent = "";
    renderProducts(products);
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

init();
