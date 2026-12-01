import { getElement, getStorageItem, setStorageItem } from './utils.js';
import { openCart } from './cart/toggleCart.js';
import showToast from './toast.js';

const userMenu = getElement('.user-menu');
const toggleUserBtn = getElement('.toggle-user');
const dropdown = getElement('.user-dropdown');

// frontend only: just the name + email are kept (never the password)
const getUser = () => {
  const user = getStorageItem('user');
  return user && user.email ? user : null;
};

/*
===============
Modal markup (shared by every page)
===============
*/
const field = ({ form, name, label, type, icon, placeholder, autocomplete, extra = '' }) => `
  <div class="auth-field">
    <label for="${form}-${name}">${label}</label>
    <div class="auth-input">
      <i class="fas ${icon}"></i>
      <input id="${form}-${name}" name="${name}" type="${type}" placeholder="${placeholder}" autocomplete="${autocomplete}" />
      ${
        type === 'password'
          ? `<button type="button" class="toggle-password" aria-label="show password"><i class="fas fa-eye"></i></button>`
          : ''
      }
    </div>
    ${extra}
    <small class="auth-error"></small>
  </div>`;

const strengthMeter = `
  <div class="password-strength" data-strength="0">
    <span></span><span></span><span></span>
    <small class="strength-label"></small>
  </div>`;

document.body.insertAdjacentHTML(
  'beforeend',
  `<div class="auth-overlay">
    <div class="auth-modal" role="dialog" aria-modal="true" aria-label="account">
      <button class="auth-close" aria-label="close"><i class="fas fa-times"></i></button>
      <aside class="auth-banner">
        <h2 class="text-slanted">comfy</h2>
        <p>Join our community and make every room feel like home.</p>
        <ul class="auth-perks">
          <li><i class="fas fa-check-circle"></i> exclusive member offers</li>
          <li><i class="fas fa-check-circle"></i> early access to new collections</li>
          <li><i class="fas fa-check-circle"></i> faster checkout</li>
        </ul>
      </aside>
      <div class="auth-body">
        <div class="auth-tabs" data-active="login">
          <button type="button" class="auth-tab" data-form="login">login</button>
          <button type="button" class="auth-tab" data-form="signup">sign up</button>
          <span class="auth-tab-indicator"></span>
        </div>

        <form class="auth-form" data-form="login" novalidate>
          <h3>welcome back</h3>
          <p class="auth-subtitle">Login to continue shopping your favourite pieces.</p>
          ${field({ form: 'login', name: 'email', label: 'email', type: 'email', icon: 'fa-envelope', placeholder: 'you@example.com', autocomplete: 'email' })}
          ${field({ form: 'login', name: 'password', label: 'password', type: 'password', icon: 'fa-lock', placeholder: 'your password', autocomplete: 'current-password' })}
          <button type="submit" class="auth-submit">login <i class="fas fa-arrow-right"></i></button>
          <p class="auth-switch">
            Don't have an account?
            <button type="button" class="auth-link" data-switch="signup">Sign up</button>
          </p>
        </form>

        <form class="auth-form" data-form="signup" novalidate>
          <h3>create account</h3>
          <p class="auth-subtitle">It only takes a minute to join Comfy.</p>
          ${field({ form: 'signup', name: 'fullname', label: 'full name', type: 'text', icon: 'fa-user', placeholder: 'Jane Doe', autocomplete: 'name' })}
          ${field({ form: 'signup', name: 'email', label: 'email', type: 'email', icon: 'fa-envelope', placeholder: 'you@example.com', autocomplete: 'email' })}
          ${field({ form: 'signup', name: 'password', label: 'password', type: 'password', icon: 'fa-lock', placeholder: 'at least 6 characters', autocomplete: 'new-password', extra: strengthMeter })}
          ${field({ form: 'signup', name: 'confirm', label: 'confirm password', type: 'password', icon: 'fa-shield-alt', placeholder: 'repeat password', autocomplete: 'new-password' })}
          <div class="auth-field">
            <label class="auth-terms">
              <input type="checkbox" name="terms" />
              <span>I agree to the terms &amp; privacy policy</span>
            </label>
            <small class="auth-error"></small>
          </div>
          <button type="submit" class="auth-submit">create account <i class="fas fa-arrow-right"></i></button>
          <p class="auth-switch">
            Already have an account?
            <button type="button" class="auth-link" data-switch="login">Login</button>
          </p>
        </form>
      </div>
    </div>
  </div>`
);

const overlay = getElement('.auth-overlay');
const modal = getElement('.auth-modal');
const tabs = getElement('.auth-tabs');
const forms = [...overlay.querySelectorAll('.auth-form')];

/*
===============
Validation
===============
*/
const validators = {
  fullname: (el) => el.value.trim().length >= 2 || 'please enter your full name',
  email: (el) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()) ||
    'please enter a valid email address',
  password: (el) => el.value.length >= 6 || 'password must be at least 6 characters',
  confirm: (el) =>
    (el.value !== '' && el.value === el.form.elements.password.value) ||
    'passwords do not match',
  terms: (el) => el.checked || 'please accept the terms to continue',
};

const validateField = (el) => {
  const result = validators[el.name](el);
  const message = result === true ? '' : result;
  const fieldDOM = el.closest('.auth-field');
  fieldDOM.classList.toggle('invalid', Boolean(message));
  fieldDOM.querySelector('.auth-error').textContent = message;
  return !message;
};

const strengthLabels = ['', 'weak', 'good', 'strong'];

const updateStrength = (input) => {
  const meter = input.closest('.auth-field').querySelector('.password-strength');
  if (!meter) return;
  const { value } = input;
  let score = 0;
  if (value.length >= 6) score++;
  if (value.length >= 8 && /[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
  if (score === 2 && /\d/.test(value) && /[^A-Za-z0-9]/.test(value)) score++;
  meter.dataset.strength = score;
  meter.querySelector('.strength-label').textContent = strengthLabels[score];
};

const resetForms = () => {
  forms.forEach((form) => {
    form.reset();
    form.querySelectorAll('.auth-field').forEach((fieldDOM) => {
      fieldDOM.classList.remove('invalid');
      fieldDOM.querySelector('.auth-error').textContent = '';
    });
    const meter = form.querySelector('.password-strength');
    if (meter) meter.dataset.strength = 0;
  });
};

/*
===============
Open / close / switch
===============
*/
const switchForm = (name) => {
  tabs.dataset.active = name;
  tabs.querySelectorAll('.auth-tab').forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.form === name);
  });
  forms.forEach((form) => form.classList.toggle('active', form.dataset.form === name));
};

const focusFirstInput = () => {
  const activeForm = forms.find((form) => form.classList.contains('active'));
  activeForm.querySelector('input').focus();
};

const openModal = (name) => {
  userMenu.classList.remove('open');
  switchForm(name);
  overlay.classList.add('show');
  document.body.classList.add('no-scroll');
  setTimeout(focusFirstInput, 300);
};

const closeModal = () => {
  overlay.classList.remove('show');
  document.body.classList.remove('no-scroll');
  resetForms();
};

/*
===============
User dropdown
===============
*/
const renderDropdown = () => {
  const user = getUser();
  toggleUserBtn.classList.toggle('signed-in', Boolean(user));

  if (!user) {
    dropdown.innerHTML = `
      <p class="user-greeting">welcome to comfy</p>
      <p class="user-hint">Sign in for a better experience</p>
      <button class="user-dropdown-btn" data-form="login">
        <i class="fas fa-sign-in-alt"></i> login
      </button>
      <button class="user-dropdown-btn primary" data-form="signup">
        <i class="fas fa-user-plus"></i> sign up
      </button>`;
    return;
  }

  dropdown.innerHTML = `
    <div class="user-profile">
      <span class="user-avatar"></span>
      <div>
        <p class="user-name"></p>
        <p class="user-email"></p>
      </div>
    </div>
    <button class="user-dropdown-btn" data-action="cart">
      <i class="fas fa-shopping-bag"></i> my cart
    </button>
    <button class="user-dropdown-btn" data-action="logout">
      <i class="fas fa-sign-out-alt"></i> logout
    </button>`;
  // user data goes in with textContent so it is never parsed as HTML
  dropdown.querySelector('.user-avatar').textContent = user.name.charAt(0);
  dropdown.querySelector('.user-name').textContent = user.name;
  dropdown.querySelector('.user-email').textContent = user.email;
};

/*
===============
Events
===============
*/
// hover opens the dropdown via CSS; click toggles it for touch + keyboard
toggleUserBtn.addEventListener('click', () => userMenu.classList.toggle('open'));

document.addEventListener('click', (e) => {
  if (!userMenu.contains(e.target)) userMenu.classList.remove('open');
});

dropdown.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  if (btn.dataset.form) openModal(btn.dataset.form);
  if (btn.dataset.action === 'cart') {
    userMenu.classList.remove('open');
    openCart();
  }
  if (btn.dataset.action === 'logout') {
    localStorage.removeItem('user');
    userMenu.classList.remove('open');
    renderDropdown();
    showToast('You have been logged out');
  }
});

overlay.addEventListener('click', (e) => {
  if (e.target === overlay || e.target.closest('.auth-close')) {
    closeModal();
    return;
  }
  const tab = e.target.closest('[data-form].auth-tab, [data-switch]');
  if (tab) {
    switchForm(tab.dataset.form || tab.dataset.switch);
    focusFirstInput();
    return;
  }
  const toggle = e.target.closest('.toggle-password');
  if (toggle) {
    const input = toggle.previousElementSibling;
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    toggle.querySelector('i').className = `fas ${show ? 'fa-eye-slash' : 'fa-eye'}`;
    toggle.setAttribute('aria-label', show ? 'hide password' : 'show password');
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (overlay.classList.contains('show')) closeModal();
  userMenu.classList.remove('open');
});

// live validation: check a field once the user leaves it, then on every keystroke
overlay.addEventListener('focusout', (e) => {
  const el = e.target;
  if (validators[el.name] && el.value) validateField(el);
});

overlay.addEventListener('input', (e) => {
  const el = e.target;
  if (el.name === 'password') updateStrength(el);
  if (validators[el.name] && el.closest('.auth-field').classList.contains('invalid')) {
    validateField(el);
  }
});

const handleSubmit = async (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  const fields = [...form.elements].filter((el) => validators[el.name]);
  const valid = fields.map(validateField).every(Boolean);

  if (!valid) {
    form.querySelector('.invalid input').focus();
    modal.classList.remove('shake');
    // restart the animation
    void modal.offsetWidth;
    modal.classList.add('shake');
    return;
  }

  const submitBtn = form.querySelector('.auth-submit');
  const btnHTML = submitBtn.innerHTML;
  submitBtn.disabled = true;
  submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> please wait...`;

  // no backend yet: simulate the request
  await new Promise((resolve) => setTimeout(resolve, 900));

  const isSignup = form.dataset.form === 'signup';
  const email = form.elements.email.value.trim();
  const name = isSignup
    ? form.elements.fullname.value.trim()
    : email.split('@')[0];
  setStorageItem('user', { name, email });

  submitBtn.disabled = false;
  submitBtn.innerHTML = btnHTML;
  closeModal();
  renderDropdown();
  showToast(isSignup ? `Welcome to Comfy, ${name}!` : `Welcome back, ${name}!`);
};

forms.forEach((form) => form.addEventListener('submit', handleSubmit));
modal.addEventListener('animationend', () => modal.classList.remove('shake'));

renderDropdown();

export { openModal };
