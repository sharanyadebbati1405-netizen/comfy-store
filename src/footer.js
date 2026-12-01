import showToast from './toast.js';

// footer markup is the same on every page, so it's rendered here once
document.body.insertAdjacentHTML(
  'beforeend',
  `<footer class="footer">
    <div class="footer-center">
      <div class="footer-brand">
        <img src="./images/logo-white.svg" class="footer-logo" alt="comfy" />
        <p>
          Thoughtfully designed furniture that brings warmth, comfort and
          character to every corner of your home.
        </p>
        <div class="footer-socials">
          <a href="https://www.facebook.com" target="_blank" rel="noopener" aria-label="facebook"><i class="fab fa-facebook-f"></i></a>
          <a href="https://www.instagram.com" target="_blank" rel="noopener" aria-label="instagram"><i class="fab fa-instagram"></i></a>
          <a href="https://www.twitter.com" target="_blank" rel="noopener" aria-label="twitter"><i class="fab fa-twitter"></i></a>
          <a href="https://www.pinterest.com" target="_blank" rel="noopener" aria-label="pinterest"><i class="fab fa-pinterest-p"></i></a>
        </div>
      </div>
      <div>
        <h4>explore</h4>
        <ul class="footer-links">
          <li><a href="index.html"><i class="fas fa-chevron-right"></i> home</a></li>
          <li><a href="products.html"><i class="fas fa-chevron-right"></i> products</a></li>
          <li><a href="about.html"><i class="fas fa-chevron-right"></i> about</a></li>
        </ul>
      </div>
      <div>
        <h4>contact</h4>
        <ul class="footer-contact">
          <li><i class="fas fa-map-marker-alt"></i> 123 Comfy Lane, Design District</li>
          <li><i class="fas fa-phone-alt"></i> +1 (555) 012-3456</li>
          <li><i class="fas fa-envelope"></i> hello@comfy.store</li>
        </ul>
      </div>
      <div>
        <h4>newsletter</h4>
        <p>Get new arrivals and exclusive offers straight to your inbox.</p>
        <form class="newsletter-form" novalidate>
          <input type="email" name="email" placeholder="your email" aria-label="email" />
          <button type="submit">subscribe</button>
        </form>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; <span class="footer-year">${new Date().getFullYear()}</span> <span>comfy</span>. all rights reserved.</p>
    </div>
  </footer>`
);

const newsletterForm = document.querySelector('.newsletter-form');

newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = newsletterForm.elements.email.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('Please enter a valid email address', 'error');
    return;
  }
  newsletterForm.reset();
  showToast('Thanks for subscribing!');
});
