// Subtle floating effect
document.querySelectorAll(".card").forEach((card, i) => {
  card.style.animation = `float 4s ease-in-out ${i * 0.3}s infinite`;
});

const style = document.createElement("style");
style.innerHTML = `
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}`;
document.head.appendChild(style);

setInterval(() => {
  const heart = document.createElement("div");
  heart.innerText = "❤️";
  heart.style.position = "fixed";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.bottom = "-20px";
  heart.style.fontSize = "24px";
  heart.style.opacity = "0.9";
  heart.style.transition = "transform 6s linear, opacity 6s";
  document.body.appendChild(heart);

  requestAnimationFrame(() => {
    heart.style.transform = "translateY(-120vh)";
    heart.style.opacity = "0";
  });

  setTimeout(() => heart.remove(), 6000);
}, 1200);

const cards = document.querySelectorAll(".card");

cards.forEach(card => {
  card.addEventListener("mousemove", e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    card.style.transform = `translate(${x * 0.05}px, ${y * 0.05}px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translate(0, 0)";
  });
});

function goToLoveVault() {
  window.location.href = "love-vault.html";
}

function goToPhotoBooth() {
  window.location.href = "photobooth.html";
}

function goBackToHub() {
  window.location.href = "hub.html";
}

function goToMemoryLane() {
  window.location.href = "memory-lane.html";
}

function goToMemoryLane(){
  window.location.href = "memory-lane.html";
}

function goToMemories() {
  window.location.href = "memories.html";
}

function goToThings() {
  window.location.href = "things.html";
}

function goToEnding() {
  window.location.href = "ending.html";
}
