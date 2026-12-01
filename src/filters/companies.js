import { getElement } from '../utils.js';
import display from '../displayProducts.js';

const setupCompanies = (store) => {
  const companies = ['all', ...new Set(store.map((product) => product.company))];
  const companiesDOM = getElement('.companies');
  const productsDOM = getElement('.products-container');

  companiesDOM.innerHTML = companies
    .map((company) => ` <button class="company-btn">${company}</button>`)
    .join('');

  companiesDOM.addEventListener('click', (e) => {
    const element = e.target;
    if (!element.classList.contains('company-btn')) return;
    const company = element.textContent;
    const newStore =
      company === 'all'
        ? store
        : store.filter((product) => product.company === company);
    display(newStore, productsDOM, true);
  });
};

export default setupCompanies;
