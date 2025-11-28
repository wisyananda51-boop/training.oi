// === BRANCHES REVEAL ANIMATION ===
const branchItems = document.querySelectorAll(".branch-item");

const branchObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("show");
        }, index * 150); // Efek muncul berurutan
      }
    });
  },
  { threshold: 0.2 }
);

branchItems.forEach((item) => branchObserver.observe(item));
