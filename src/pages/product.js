// global imports
import '../global.js';
// specific
import { addToCart } from '../cart/setupCart.js';
import { formatProduct } from '../store.js';
import { singleProductUrl, getElement, formatPrice } from '../utils.js';

// selections
const loading = getElement('.page-loading');
const centerDOM = getElement('.single-product-center');
const pageTitleDOM = getElement('.page-hero-title');
const imgDOM = getElement('.single-product-img');
const titleDOM = getElement('.single-product-title');
const companyDOM = getElement('.single-product-company');
const priceDOM = getElement('.single-product-price');
const colorsDOM = getElement('.single-product-colors');
const descDOM = getElement('.single-product-desc');
const cartBtn = getElement('.addToCartBtn');

// cart product (set once the product has loaded)
let cartProduct;
cartBtn.disabled = true;

const showError = () => {
  centerDOM.innerHTML = `
    <div>
      <h3 class="error">sorry, something went wrong</h3>
      <a href="index.html" class="btn">back home</a>
    </div>`;
};

// show product when page loads
window.addEventListener('DOMContentLoaded', async () => {
  const id = new URLSearchParams(window.location.search).get('id');

  try {
    if (!id) throw new Error('missing product id');
    const response = await fetch(
      `${singleProductUrl}?id=${encodeURIComponent(id)}`
    );
    if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);

    const data = await response.json();
    cartProduct = formatProduct(data);
    const { name, company, price, colors, image } = cartProduct;

    document.title = `${name.toUpperCase()} | Comfy`;
    pageTitleDOM.textContent = `Home / ${name}`;
    imgDOM.src = image;
    imgDOM.alt = name;
    titleDOM.textContent = name;
    companyDOM.textContent = `by ${company}`;
    priceDOM.textContent = formatPrice(price);
    descDOM.textContent = data.fields.description;
    colorsDOM.innerHTML = colors
      .map(
        (color) =>
          `<span class="product-color" style="background-color: ${color}"></span>`
      )
      .join('');
    cartBtn.disabled = false;
  } catch (error) {
    console.log(error);
    showError();
  }

  loading.style.display = 'none';
});

cartBtn.addEventListener('click', () => {
  if (cartProduct) addToCart(cartProduct.id, cartProduct);
});
