// === header.js (stable dropdown hover + modal + mobile) ===

// Helper functions
const q = (sel, root = document) => root.querySelector(sel);
const qa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ---------- DROPDOWNS ---------- */
const MENU_CLOSE_DELAY = 300; // milliseconds delay before closing
const menuItems = qa(".menu-item");

menuItems.forEach((item) => {
  const dropdown = item.querySelector(".dropdown");
  let closeTimer = null;

  if (!dropdown) return;

  // Function to open dropdown
  const open = () => {
    if (closeTimer) clearTimeout(closeTimer);
    dropdown.classList.add("open");
    item.classList.add("open");
    dropdown.style.zIndex = "9999";
  };

  // Function to close dropdown (after slight delay)
  const close = () => {
    closeTimer = setTimeout(() => {
      dropdown.classList.remove("open");
      item.classList.remove("open");
      dropdown.style.zIndex = "";
    }, MENU_CLOSE_DELAY);
  };

  // Open when mouse enters the item (button or dropdown)
  item.addEventListener("mouseenter", open);
  dropdown.addEventListener("mouseenter", open);

  // Close when leaving both button & dropdown
  item.addEventListener("mouseleave", close);
  dropdown.addEventListener("mouseleave", close);

  // Keep open when tabbing via keyboard
  const btn = item.querySelector("button");
  if (btn) {
    btn.addEventListener("focus", open);
    btn.addEventListener("blur", close);
  }
});

/* ---------- MOBILE MENU ---------- */
const mobileToggle = q("#mobileToggle");
const mobileMenu = q("#mobileMenu");

if (mobileToggle && mobileMenu) {
  mobileToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const active = mobileMenu.classList.toggle("show");
    mobileToggle.textContent = active ? "✕" : "☰";
  });

  document.addEventListener("click", (e) => {
    if (!mobileMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
      mobileMenu.classList.remove("show");
      mobileToggle.textContent = "☰";
    }
  });
}

/* ---------- MODAL (Get Demo Form) ---------- */
const demoBtn = q("#demoBtn");
const demoModal = q("#demoModal");
const closeModalBtn = q("#closeModal");

function openModal() {
  demoModal.classList.add("show");
  document.body.style.overflow = "hidden"; // prevent scroll
  setTimeout(() => {
    const firstInput = demoModal.querySelector("input, select");
    if (firstInput) firstInput.focus();
  }, 150);
}

function closeModal() {
  demoModal.classList.remove("show");
  document.body.style.overflow = "";
}

if (demoBtn) demoBtn.addEventListener("click", openModal);
if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);

// Close when clicking outside
if (demoModal) {
  demoModal.addEventListener("click", (e) => {
    if (e.target === demoModal) closeModal();
  });
}

// Close on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    qa(".dropdown.open").forEach((d) => d.classList.remove("open"));
    if (demoModal.classList.contains("show")) closeModal();
  }
});

/* ---------- SIMPLE NAVIGATION FUNCTION ---------- */
function navigateTo(path) {
  window.location.href = path;
}
