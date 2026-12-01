// import
import {
  getStorageItem,
  setStorageItem,
  formatPrice,
  getElement,
} from '../utils.js';
import { openCart } from './toggleCart.js';
import { findProduct } from '../store.js';
import addToCartDOM from './addToCartDOM.js';

const cartItemCountDOM = getElement('.cart-item-count');
const cartItemsDOM = getElement('.cart-items');
const cartTotalDOM = getElement('.cart-total');

let cart = getStorageItem('cart');

// product can be passed in directly (single product page) when the store is empty
export const addToCart = (id, product = findProduct(id)) => {
  if (!id) return;
  const item = cart.find((cartItem) => cartItem.id === id);

  if (!item) {
    if (!product) return;
    const { name, price, image } = product;
    const newItem = { id, name, price, image, amount: 1 };
    cart = [...cart, newItem];
    addToCartDOM(newItem);
  } else {
    const amount = changeAmount(id, 1);
    cartItemsDOM.querySelector(`.cart-item-amount[data-id="${id}"]`).textContent =
      amount;
  }
  updateCart();
  openCart();
};

function updateCart() {
  // item count + total in a single pass
  const { amount, total } = cart.reduce(
    (acc, cartItem) => {
      acc.amount += cartItem.amount;
      acc.total += cartItem.price * cartItem.amount;
      return acc;
    },
    { amount: 0, total: 0 }
  );
  cartItemCountDOM.textContent = amount;
  cartTotalDOM.textContent = `Total : ${formatPrice(total)} `;
  setStorageItem('cart', cart);
}

function removeItem(id) {
  cart = cart.filter((cartItem) => cartItem.id !== id);
}

// step: +1 to increase, -1 to decrease
function changeAmount(id, step) {
  let newAmount;
  cart = cart.map((cartItem) => {
    if (cartItem.id !== id) return cartItem;
    newAmount = cartItem.amount + step;
    return { ...cartItem, amount: newAmount };
  });
  return newAmount;
}

function setupCartFunctionality() {
  cartItemsDOM.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const { id } = btn.dataset;
    const cartItemDOM = btn.closest('.cart-item');

    if (btn.classList.contains('cart-item-remove-btn')) {
      removeItem(id);
      cartItemDOM.remove();
    } else if (btn.classList.contains('cart-item-increase-btn')) {
      btn.nextElementSibling.textContent = changeAmount(id, 1);
    } else if (btn.classList.contains('cart-item-decrease-btn')) {
      const newAmount = changeAmount(id, -1);
      if (newAmount === 0) {
        removeItem(id);
        cartItemDOM.remove();
      } else {
        btn.previousElementSibling.textContent = newAmount;
      }
    } else {
      return;
    }
    updateCart();
  });
}

const init = () => {
  // add all cart items to the dom
  cart.forEach(addToCartDOM);
  // display count + total
  updateCart();
  // setup cart functionality
  setupCartFunctionality();
};
init();
