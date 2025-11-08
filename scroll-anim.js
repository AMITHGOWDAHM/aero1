// scroll-anim.js — Simple Framer-Motion-like animations using IntersectionObserver

const animatedElements = document.querySelectorAll(
  ".fade-up, .slide-left, .slide-right, .fade-in-scale"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      } else {
        // optional: remove this line if you don’t want reset on scroll up
        entry.target.classList.remove("in-view");
      }
    });
  },
  { threshold: 0.25 } // triggers when 25% visible
);

animatedElements.forEach((el) => observer.observe(el));
