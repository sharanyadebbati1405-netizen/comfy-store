// global imports
import './src/global.js';
// specific imports
import fetchProducts from './src/fetchProducts.js';
import { setupStore, store } from './src/store.js';
import display from './src/displayProducts.js';
import { getElement } from './src/utils.js';

const init = async () => {
  const featuredDOM = getElement('.featured-center');
  const products = await fetchProducts();
  if (products) {
    // add products to the store
    setupStore(products);
  }
  if (store.length < 1) {
    featuredDOM.innerHTML = `<h3 class="filter-error">sorry, there was an error loading products</h3>`;
    return;
  }
  const featured = store.filter((product) => product.featured);
  display(featured, featuredDOM);
};

window.addEventListener('DOMContentLoaded', init);
