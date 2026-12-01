import { getStorageItem, setStorageItem } from './utils.js';

let store = getStorageItem('store');

// flatten the API response into the shape the app uses
const formatProduct = ({ id, fields }) => {
  const { featured = false, name, price, company, colors, image } = fields;
  return { id, featured, name, price, company, colors, image: image[0].thumbnails.large.url };
};

const setupStore = (products) => {
  store = products.map(formatProduct);
  setStorageItem('store', store);
};

const findProduct = (id) => store.find((product) => product.id === id);

export { store, setupStore, findProduct, formatProduct };
