const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.3 });

// Mission + Vision
document.querySelectorAll(".mission, .vission").forEach(el => {
  observer.observe(el);
});

// Choose Cards
document.querySelectorAll(".choose-card").forEach(el => {
  observer.observe(el);
});
