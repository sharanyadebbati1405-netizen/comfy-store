// global imports
import '../global.js';

//  filter imports
import setupSearch from '../filters/search.js';
import setupCompanies from '../filters/companies.js';
import setupPrice from '../filters/price.js';

// specific imports
import { store, setupStore } from '../store.js';
import display from '../displayProducts.js';
import { getElement } from '../utils.js';
import fetchProducts from '../fetchProducts.js';

const init = async () => {
  const loading = getElement('.page-loading');
  const productsDOM = getElement('.products-container');

  // only fetch when nothing is cached in localStorage
  if (store.length < 1) {
    const products = await fetchProducts();
    if (products) setupStore(products);
  }

  if (store.length < 1) {
    productsDOM.innerHTML = `<h3 class="filter-error">sorry, there was an error loading products</h3>`;
  } else {
    display(store, productsDOM);
    setupSearch(store);
    setupCompanies(store);
    setupPrice(store);
  }
  loading.style.display = 'none';
};

init();
