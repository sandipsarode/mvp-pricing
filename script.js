document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".pricing-card");

  if (!cards.length) {
    return;
  }

  const setActiveCard = (activeCard) => {
    cards.forEach((card) => {
      card.classList.toggle("active-glow", card === activeCard);
    });
  };

  setActiveCard(document.querySelector(".pricing-card.featured") || cards[0]);

  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => setActiveCard(card));
    card.addEventListener("focusin", () => setActiveCard(card));
  });
});
