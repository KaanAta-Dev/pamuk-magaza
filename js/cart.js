/*===== Sepet: ekleme, çıkarma, adet ve localStorage =====*/

const STORAGE_KEY = "pamuk-sepet";
const MAX_QUANTITY = 10;

function readCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Tarayıcı depolamaya izin vermiyor; sepet bu sayfada yine çalışır.
  }
  document.dispatchEvent(new CustomEvent("cart:change"));
}

function findItem(cart, id, size) {
  return cart.find((entry) => entry.id === id && entry.size === size);
}

export function getCart() {
  return readCart();
}

export function getCartCount() {
  return readCart().reduce((total, entry) => total + entry.quantity, 0);
}

export function addToCart(id, size) {
  const cart = readCart();
  const item = findItem(cart, id, size);

  if (item) {
    item.quantity = Math.min(item.quantity + 1, MAX_QUANTITY);
  } else {
    cart.push({ id, size, quantity: 1 });
  }

  saveCart(cart);
}

export function updateQuantity(id, size, quantity) {
  let cart = readCart();

  if (quantity <= 0) {
    cart = cart.filter((entry) => !(entry.id === id && entry.size === size));
  } else {
    const item = findItem(cart, id, size);
    if (item) item.quantity = Math.min(quantity, MAX_QUANTITY);
  }

  saveCart(cart);
}

export function clearCart() {
  saveCart([]);
}
