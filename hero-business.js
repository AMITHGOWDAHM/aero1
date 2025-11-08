// ========= HERO SLIDER =========
const slides = document.querySelectorAll(".slide");
let current = 0;

function showSlide(index) {
  slides.forEach((s, i) => {
    s.style.backgroundImage = `url(${s.dataset.src})`;
    s.classList.toggle("active", i === index);
  });
}
document.querySelector(".prev").onclick = () => {
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
};
document.querySelector(".next").onclick = () => {
  current = (current + 1) % slides.length;
  showSlide(current);
};

// auto-slide
setInterval(() => {
  current = (current + 1) % slides.length;
  showSlide(current);
}, 6000);
showSlide(current);

// ========= ACCORDION =========
document.querySelectorAll(".acc-header").forEach((header) => {
  header.addEventListener("click", () => {
    const item = header.parentElement;
    document.querySelectorAll(".acc-item").forEach((i) => {
      if (i !== item) i.classList.remove("active");
    });
    item.classList.toggle("active");
  });
});

// ========= SCROLL ANIMATION =========
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      } else {
        entry.target.classList.remove("in-view");
      }
    });
  },
  { threshold: 0.3 }
);

document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));

// ========= Volume Button (Demo) =========
document.querySelector(".volume-btn").addEventListener("click", () => {
  alert("Volume control placeholder — attach your video sound toggle here!");
});
