const messages = [
  "I get scared of losing you sometimes.",
  "You make me calmer without trying.",
  "I notice every small thing about you.",
  "I feel lucky just having you.",
  "I miss you even when we just talked.",
  "You changed me in ways I didn’t expect.",
  "You’re my comfort place.",
  "I act strong, but I need you too.",
  "I replay our moments in my head.",
  "You make normal days special.",
  "I smile randomly thinking about you.",
  "You matter more than I show."
];

const container = document.getElementById("bubbleContainer");

messages.forEach(msg => {
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.innerText = "?";

  let x = Math.random() * (container.clientWidth - 95);
  let y = Math.random() * (container.clientHeight - 95);

  let dx = (Math.random() - 0.5) * 1;
  let dy = (Math.random() - 0.5) * 1;

  function move() {
    const maxX = container.clientWidth - 95;
    const maxY = container.clientHeight - 95;

    x += dx;
    y += dy;

    if (x <= 0 || x >= maxX) dx *= -1;
    if (y <= 0 || y >= maxY) dy *= -1;

    bubble.style.left = x + "px";
    bubble.style.top = y + "px";

    requestAnimationFrame(move);
  }

  move();

  bubble.addEventListener("click", () => {
    bubble.classList.add("pop");

    const msgBox = document.createElement("div");
    msgBox.className = "message";
    msgBox.innerText = msg;
    msgBox.style.left = x + "px";
    msgBox.style.top = y + "px";

    container.appendChild(msgBox);

    setTimeout(() => {
      msgBox.style.opacity = 1;
    }, 400);

    setTimeout(() => bubble.remove(), 400);
  });

  container.appendChild(bubble);
});
