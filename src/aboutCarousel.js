import { getElement } from './utils.js';

// 5 showcase cards (images + ids come from the store API)
const cards = [
  {
    tag: 'seating',
    title: 'Handcrafted Accent Chairs',
    text: 'Every curve is shaped by hand and finished to last for decades of everyday comfort.',
    image: 'https://course-api.com/images/store/product-3.jpeg',
    link: 'product.html?id=rec8kkCmSiMkbkiko',
  },
  {
    tag: 'living room',
    title: 'Modern Living Spaces',
    text: 'Deep seats, soft fabrics and clean lines made for slow evenings at home.',
    image: 'https://course-api.com/images/store/product-9.jpeg',
    link: 'product.html?id=recmg2a1ctaEJNZhu',
  },
  {
    tag: 'dining',
    title: 'Gather Around The Table',
    text: 'Solid wood dining pieces built for long dinners, big families and good stories.',
    image: 'https://course-api.com/images/store/product-2.jpeg',
    link: 'product.html?id=rec4f2RIftFCb7aHh',
  },
  {
    tag: 'bedroom',
    title: 'Restful Bedrooms',
    text: 'Generous frames and calm tones that turn your bedroom into a quiet retreat.',
    image: 'https://course-api.com/images/store/product-8.jpeg',
    link: 'product.html?id=recjMK1jgTb2ld7sv',
  },
  {
    tag: 'storage',
    title: 'Smart Storage & Shelving',
    text: 'Display what you love and hide what you don’t with open, airy shelving.',
    image: 'https://course-api.com/images/store/product-7.jpeg',
    link: 'product.html?id=recZEougL5bbY4AEx',
  },
];

const scene = getElement('.carousel-scene');
const ring = getElement('.carousel-ring');
const dotsDOM = getElement('.carousel-dots');
const prevBtn = getElement('.carousel-prev');
const nextBtn = getElement('.carousel-next');

const total = cards.length;
const step = 360 / total;
// degrees per second for the continuous spin
const spinSpeed = 14;
// how long the ring waits after a manual move before spinning again
const resumeDelay = 3000;

// angle is never wrapped, so the ring always turns the short way round
let angle = 0;
let hovering = false;
let pausedUntil = 0;
let lastFrame = null;
let dragStartX = null;
let dragged = false;

ring.style.setProperty('--step', `${step}deg`);
ring.innerHTML = cards
  .map(
    ({ tag, title, text, image, link }, index) => `
    <article class="carousel-card" data-index="${index}" style="--i: ${index}">
      <div class="carousel-card-inner">
        <div class="carousel-face carousel-front">
          <div class="carousel-img">
            <img src="${image}" alt="${title}" loading="lazy" draggable="false" />
          </div>
          <h3 class="carousel-title">${title}</h3>
          <p class="carousel-hint"><i class="fas fa-hand-pointer"></i> tap to explore</p>
        </div>
        <div class="carousel-face carousel-back">
          <span class="carousel-tag">${tag}</span>
          <h3 class="carousel-title">${title}</h3>
          <p class="carousel-text">${text}</p>
          <div class="carousel-actions">
            <a href="${link}" class="btn carousel-btn">shop now</a>
            <button type="button" class="carousel-flip-back">back</button>
          </div>
        </div>
      </div>
    </article>`
  )
  .join('');

dotsDOM.innerHTML = cards
  .map(
    (card, index) =>
      `<button class="carousel-dot" data-index="${index}" aria-label="show card ${index + 1}"></button>`
  )
  .join('');

const cardsDOM = [...ring.querySelectorAll('.carousel-card')];
const dots = [...dotsDOM.querySelectorAll('.carousel-dot')];

// the card closest to the front
const nearestPosition = () => Math.round(angle / step);
const activeIndex = () => ((nearestPosition() % total) + total) % total;

// distance from the centre so the cards don't overlap, recalculated on resize
const setRadius = () => {
  const width = ring.offsetWidth;
  const radius = Math.round(width / 2 / Math.tan(Math.PI / total) + width * 0.18);
  ring.style.setProperty('--carousel-radius', `${radius}px`);
};

const update = () => {
  ring.style.transform = `translateZ(calc(var(--carousel-radius) * -1)) rotateY(${-angle}deg)`;
  const active = activeIndex();
  cardsDOM.forEach((card, index) => {
    card.classList.toggle('active', index === active);
    if (index !== active) card.classList.remove('flipped');
  });
  dots.forEach((dot, index) => dot.classList.toggle('active', index === active));
};

// manual moves snap to a card with the CSS transition, then the spin resumes later
const move = (direction) => {
  ring.classList.remove('spinning');
  pausedUntil = performance.now() + resumeDelay;
  angle = (nearestPosition() + direction) * step;
  update();
};

const goTo = (index) => {
  let diff = index - activeIndex();
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  move(diff);
};

const isPaused = (now) =>
  hovering || dragStartX !== null || now < pausedUntil || !!ring.querySelector('.flipped');

// continuous spin, runs from page load
const spin = (now) => {
  // cap the step so the ring doesn't jump after the tab was in the background
  const delta = lastFrame === null ? 0 : Math.min(now - lastFrame, 50);
  lastFrame = now;
  if (!isPaused(now)) {
    ring.classList.add('spinning');
    angle += (spinSpeed * delta) / 1000;
    update();
  }
  requestAnimationFrame(spin);
};

const toggleFlip = (card) => {
  // line the card up with the front before flipping it
  if (!card.classList.contains('flipped')) move(0);
  card.classList.toggle('flipped');
};

/*
===============
Events
===============
*/
ring.addEventListener('click', (e) => {
  if (dragged) return;
  const card = e.target.closest('.carousel-card');
  if (!card || e.target.closest('a')) return;
  const index = Number(card.dataset.index);

  if (e.target.closest('.carousel-flip-back')) {
    card.classList.remove('flipped');
    pausedUntil = performance.now() + resumeDelay;
    return;
  }
  // side card: bring it to the front, front card: flip it
  if (index !== activeIndex()) goTo(index);
  else toggleFlip(card);
});

prevBtn.addEventListener('click', () => move(-1));
nextBtn.addEventListener('click', () => move(1));
dotsDOM.addEventListener('click', (e) => {
  const dot = e.target.closest('.carousel-dot');
  if (dot) goTo(Number(dot.dataset.index));
});

scene.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') move(-1);
  if (e.key === 'ArrowRight') move(1);
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    toggleFlip(cardsDOM[activeIndex()]);
  }
});

// swipe / drag to spin
scene.addEventListener('pointerdown', (e) => {
  dragStartX = e.clientX;
  dragged = false;
});
scene.addEventListener('pointermove', (e) => {
  if (dragStartX !== null && Math.abs(e.clientX - dragStartX) > 10) dragged = true;
});
window.addEventListener('pointerup', (e) => {
  if (dragStartX === null) return;
  const distance = e.clientX - dragStartX;
  dragStartX = null;
  if (Math.abs(distance) > 50) move(distance > 0 ? -1 : 1);
});

// pause while the mouse is over the carousel so cards are easy to click
const carousel = scene.parentElement;
carousel.addEventListener('mouseenter', () => {
  hovering = true;
});
carousel.addEventListener('mouseleave', () => {
  hovering = false;
});

window.addEventListener('resize', setRadius);

setRadius();
update();
requestAnimationFrame(spin);
