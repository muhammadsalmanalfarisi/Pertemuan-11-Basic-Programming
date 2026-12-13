// Animasi scroll-up untuk setiap card, sesuai tujuan Modul Praktik #11.
const revealCards = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

revealCards.forEach((card) => {
  revealObserver.observe(card);
});
