const slider = document.querySelector(".testimonials-slider");
const dotsContainer = document.querySelector(".testimonial-dots");
const cards = document.querySelectorAll(".testimonial-card");
const totalCards = cards.length;

// Determine how many cards are visible based on screen size
function getCardsPerView() {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 768) return 2;
  return 1;
}

let currentIndex = 0;

function renderDots() {
  dotsContainer.innerHTML = "";
  const totalDots = Math.ceil(totalCards / getCardsPerView());

  for (let i = 0; i < totalDots; i++) {
    const dot = document.createElement("span");
    if (i === currentIndex) dot.classList.add("active");
    dot.addEventListener("click", () => {
      currentIndex = i;
      updateSlider();
    });
    dotsContainer.appendChild(dot);
  }
}

function updateSlider() {
  const cardsPerView = getCardsPerView();
  const offset = currentIndex * cardsPerView * (cards[0].offsetWidth + 16); // 16px = gap
  slider.style.transform = `translateX(-${offset}px)`;
  renderDots();
}

window.addEventListener("resize", () => {
  currentIndex = 0;
  updateSlider();
});

updateSlider();
