import { getElement } from '../utils.js';

const cartOverlay = getElement('.cart-overlay');
const closeCartBtn = getElement('.cart-close');
const toggleCartBtn = getElement('.toggle-cart');

export const openCart = () => {
  cartOverlay.classList.add('show');
};

toggleCartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', () => {
  cartOverlay.classList.remove('show');
});
