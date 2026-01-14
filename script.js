// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

/* Theme toggle with sun/moon images */
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
let isLight = false; // start in earthy (light) mode off

themeToggle.addEventListener('click', () => {
  isLight = !isLight;
  document.body.classList.toggle('light-mode', isLight);
  themeIcon.src = isLight ? 'assets/sun.png' : 'assets/moon.png';
});

// Light mode overrides (simple class toggle)
const style = document.createElement('style');
style.innerHTML = `
  .light-mode {
    background-color: #FFFFFF;
    color: #333333;
  }
  .light-mode .site-header {
    background-color: rgba(255,255,255,0.9);
    border-bottom-color: rgba(0,0,0,0.08);
  }
  .light-mode .section-title { color: #1B263B; }
  .light-mode .edu-item,
  .light-mode .interest-box,
  .light-mode .skill-card,
  .light-mode .carousel,
  .light-mode .contact-card {
    background-color: #FFFFFF;
    color: #2D3A3A;
    border-color: #E5E7EB;
  }
`;
document.head.appendChild(style);

/* Interests cycling (hover or click) */
const interests = ['UI Designing', 'Problem Solving'];
const interestBox = document.getElementById('interestBox');
const interestText = document.getElementById('interestText');
let interestIndex = 0;

function cycleInterest() {
  interestIndex = (interestIndex + 1) % interests.length;
  interestText.textContent = interests[interestIndex];
}
interestBox.addEventListener('mouseenter', cycleInterest);
interestBox.addEventListener('click', cycleInterest);
interestBox.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') cycleInterest();
});

/* Skills cards: click to zoom (toggle active) */
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('active');
  });
});

/* Certifications carousel (centered, smoother) */
const track = document.querySelector('.carousel-track');
const slides = Array.from(document.querySelectorAll('.slide'));
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let currentIndex = 0;

function updateCarousel() {
  const offset = -currentIndex * 100; // percentage
  track.style.transform = `translateX(${offset}%)`;
  // simple fade effect by adjusting opacity
  slides.forEach((s, i) => s.style.opacity = i === currentIndex ? '1' : '0.92');
}

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateCarousel();
});
nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateCarousel();
});

// Auto-advance every 6s (promise + async)
function autoAdvance() {
  return new Promise(resolve => {
    setTimeout(() => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateCarousel();
      resolve();
    }, 6000);
  });
}
async function startAutoCarousel() {
  updateCarousel();
  while (true) {
    await autoAdvance();
  }
}
startAutoCarousel();
