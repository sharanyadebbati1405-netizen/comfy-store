import { getElement } from '../utils.js';
import display from '../displayProducts.js';

const setupPrice = (store) => {
  const priceInput = getElement('.price-filter');
  const priceValue = getElement('.price-value');
  const productsDOM = getElement('.products-container');

  // setup filter (prices are in cents)
  const maxPrice = Math.ceil(
    Math.max(...store.map((product) => product.price)) / 100
  );
  priceInput.value = maxPrice;
  priceInput.max = maxPrice;
  priceInput.min = 0;
  priceValue.textContent = `Value : $${maxPrice}`;

  priceInput.addEventListener('input', () => {
    const value = parseInt(priceInput.value, 10);
    priceValue.textContent = `Value : $${value}`;
    const newStore = store.filter((product) => product.price / 100 <= value);
    display(newStore, productsDOM, true);
  });
};

export default setupPrice;
