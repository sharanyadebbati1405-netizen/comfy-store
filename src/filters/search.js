import { getElement } from '../utils.js';
import display from '../displayProducts.js';

const setupSearch = (store) => {
  const form = getElement('.input-form');
  const nameInput = getElement('.search-input');
  const productsDOM = getElement('.products-container');

  // prevent page reload on Enter
  form.addEventListener('submit', (e) => e.preventDefault());

  nameInput.addEventListener('input', () => {
    const value = nameInput.value.trim().toLowerCase();
    const newStore = value
      ? store.filter((product) => product.name.toLowerCase().startsWith(value))
      : store;
    display(newStore, productsDOM, true);
  });
};

export default setupSearch;
