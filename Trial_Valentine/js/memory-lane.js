document.querySelectorAll(".polaroid").forEach(card => {
  card.addEventListener("click", () => {
    const inner = card.querySelector(".inner");
    inner.classList.toggle("flipped");
  });
});
