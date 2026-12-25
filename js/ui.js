/*===== Ortak arayüz parçaları: fiyat biçimi ve ürün kartı =====*/

const priceFormatter = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
});

export function formatPrice(amount) {
  return priceFormatter.format(amount);
}

export function getDiscount(product) {
  if (product.oldPrice === null) return 0;
  return Math.round((1 - product.price / product.oldPrice) * 100);
}

function createBadges(product) {
  const badges = [];
  const discount = getDiscount(product);

  if (discount > 0) {
    badges.push(`<span class="badge badge--sale">%${discount}</span>`);
  }
  if (product.isNew) {
    badges.push(`<span class="badge badge--new">Yeni</span>`);
  }

  return badges.join("");
}

export function createPrice(product) {
  const oldPrice =
    product.oldPrice === null
      ? ""
      : `<del class="price price--old"><span class="sr-only">Eski fiyat:</span> ${formatPrice(product.oldPrice)}</del>`;

  return `<span class="price">${formatPrice(product.price)}</span>${oldPrice}`;
}

function createAction(product) {
  if (product.sizes.length > 1) {
    return `<a class="btn product-card__add" href="urun.html?id=${product.id}">Beden seç</a>`;
  }

  return `<button type="button" class="btn product-card__add" data-id="${product.id}">Sepete ekle</button>`;
}

export function createProductCard(product) {
  return `
    <article class="product-card">
      <div class="product-card__media">
        <img
          class="product-card__image"
          src="${product.image}"
          alt="${product.imageAlt}"
          width="800"
          height="1000"
          loading="lazy"
        />
        <div class="product-card__badges">${createBadges(product)}</div>
      </div>
      <div class="product-card__body">
        <p class="product-card__meta">${product.categoryName} · ${product.color}</p>
        <h3 class="product-card__title">
          <a href="urun.html?id=${product.id}">${product.name}</a>
        </h3>
        <p class="product-card__price">${createPrice(product)}</p>
                ${createAction(product)}
      </div>
    </article>
  `;
}

export function showAdded(button, product) {
  button.textContent = "Eklendi ✓";
  document.querySelector("#cart-announcer").textContent =
    `${product.name} sepete eklendi.`;

  setTimeout(() => {
    button.textContent = "Sepete ekle";
  }, 1500);
}
