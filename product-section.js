// ===== SLIDER =====
const slider = document.querySelector(".slider");
const slides = document.querySelectorAll(".card");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const dotsContainer = document.querySelector(".dots");

let index = 0;

// Create dots
slides.forEach((_, i) => {
  const dot = document.createElement("div");
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => goToSlide(i));
  dotsContainer.appendChild(dot);
});

const dots = dotsContainer.querySelectorAll("div");

function updateDots() {
  dots.forEach((d, i) => d.classList.toggle("active", i === index));
}

function goToSlide(i) {
  index = i;
  slider.style.transform = `translateX(-${index * 100}%)`;
  updateDots();
}

function nextSlide() {
  index = (index + 1) % slides.length;
  goToSlide(index);
}

function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  goToSlide(index);
}

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

setInterval(nextSlide, 6000); // auto-slide every 6s

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("in-view");
    });
  },
  { threshold: 0.3 }
);
document.querySelectorAll(".fade-up").forEach(el => observer.observe(el));
