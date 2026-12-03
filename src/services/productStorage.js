// Temporary browser storage. Replace this with API calls later.
const STORAGE_KEY = 'littlehd_products';

export function getProducts() {
  try {
    const products = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(products) ? products : [];
  } catch {
    return [];
  }
}

export function saveProducts(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}
