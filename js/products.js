/*===== Ürün verileri: products.json dosyasını okur =====*/

const PRODUCTS_URL = "data/products.json";

export async function getProducts() {
  const response = await fetch(PRODUCTS_URL);

  if (!response.ok) {
    throw new Error(`Ürünler yüklenemedi (${response.status})`);
  }

  return response.json();
}
