// API endpoints (permanent domain)
const allProductsUrl = 'https://www.course-api.com/javascript-store-products';
// single product: append ?id=<productId>
// e.g. https://www.course-api.com/javascript-store-single-product?id=rec43w3ipXvP28vog
const singleProductUrl =
  'https://www.course-api.com/javascript-store-single-product';

const getElement = (selection) => {
  const element = document.querySelector(selection);
  if (element) return element;
  throw new Error(
    `Please check "${selection}" selector, no such element exist`
  );
};

// create the formatter once instead of on every call
const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

// prices come from the API in cents
const formatPrice = (price) => priceFormatter.format(price / 100);

const getStorageItem = (item) => {
  try {
    return JSON.parse(localStorage.getItem(item)) || [];
  } catch (error) {
    return [];
  }
};

const setStorageItem = (name, item) => {
  localStorage.setItem(name, JSON.stringify(item));
};

export {
  allProductsUrl,
  singleProductUrl,
  getElement,
  formatPrice,
  getStorageItem,
  setStorageItem,
};
