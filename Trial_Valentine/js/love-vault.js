const correctPassword = "1010";
let input = "";

const digits = document.querySelectorAll(".digit");
const buttons = document.querySelectorAll(".keypad button");
const lockScreen = document.getElementById("lock-screen");
const vault = document.getElementById("vault-content");

/* PASSWORD */
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    if (btn.id === "clear") input = input.slice(0, -1);
    else if (btn.innerText && input.length < 4) input += btn.innerText;
    updateDigits();
    if (input.length === 4) checkPassword();
  });
});

function updateDigits() {
  digits.forEach((d, i) => d.textContent = input[i] ? "●" : "•");
}

function checkPassword() {
  if (input === correctPassword) unlock();
  else {
    shake();
    input = "";
    updateDigits();
  }
}

function unlock() {
  lockScreen.style.opacity = "0";
  setTimeout(() => {
    lockScreen.style.display = "none";
    vault.style.display = "block";
    document.body.style.overflow = "auto";
    requestAnimationFrame(() => vault.classList.add("revealed"));
  }, 600);
}

function shake() {
  lockScreen.animate(
    [
      { transform: "translateX(0)" },
      { transform: "translateX(-10px)" },
      { transform: "translateX(10px)" },
      { transform: "translateX(0)" }
    ],
    { duration: 300 }
  );
}

/* WHY I LOVE YOU */
const messages = [
  "Because your smile can calm storms I never talk about 🤍",
  "Because you feel like home, even when everything else feels loud.",
  "Because loving you feels natural, not forced 💫",
  "Because the way you laugh makes moments lighter.",
  "Because you see goodness where others overlook it.",
  "Because your presence alone is comforting 🌷",
  "Because you make ordinary days feel special.",
  "Because you love with your whole heart 💖",
  "Because you’re gentle in a world that isn’t always kind.",
  "Because being with you feels safe 🤍",

  "Because the way you care shows in the smallest things.",
  "Because you listen with your heart, not just your ears.",
  "Because your voice feels like peace.",
  "Because your happiness matters to me more than my own.",
  "Because you make me believe in us 🌙",
  "Because your hugs feel like protection.",
  "Because you love deeply and sincerely 💕",
  "Because you bring warmth wherever you go.",
  "Because even silence with you feels comfortable.",
  "Because you make me want to be better.",

  "Because your eyes hold kindness and strength.",
  "Because you never try to be someone you’re not.",
  "Because loving you feels like a privilege 🤍",
  "Because your presence makes everything softer.",
  "Because you’re beautiful in ways that go beyond appearance.",
  "Because you care without expecting anything back.",
  "Because you make my heart feel understood.",
  "Because you turn moments into memories 💫",
  "Because you make love feel simple.",
  "Because your smile stays with me.",

  "Because the way you exist is comforting.",
  "Because you bring calm into my chaos.",
  "Because you make my days brighter ☀️",
  "Because you love in the most genuine way.",
  "Because you’re patient and understanding.",
  "Because you make effort without being asked.",
  "Because your presence feels like reassurance.",
  "Because loving you feels peaceful 🤍",
  "Because you notice the little things.",
  "Because you make my heart feel full.",

  "Because you care deeply and quietly.",
  "Because your laughter is contagious 😊",
  "Because you accept me as I am.",
  "Because you bring joy without trying.",
  "Because you’re emotionally strong.",
  "Because you make life feel warmer.",
  "Because loving you feels right 💖",
  "Because your kindness never goes unnoticed.",
  "Because you’re thoughtful in ways that matter.",
  "Because you make me feel chosen.",

  "Because your presence alone changes my mood.",
  "Because you make love feel safe.",
  "Because your heart is beautiful.",
  "Because you care even when you’re tired.",
  "Because you make effort effortlessly.",
  "Because you understand without words.",
  "Because loving you feels steady 🌙",
  "Because you make me feel valued.",
  "Because you bring comfort with just a look.",
  "Because you make me believe in love.",

  "Because you feel like a blessing.",
  "Because you bring peace into my heart 🤍",
  "Because your warmth feels endless.",
  "Because you make moments meaningful.",
  "Because you care in ways that matter.",
  "Because loving you feels grounding.",
  "Because you make my heart feel calm.",
  "Because your presence feels like reassurance.",
  "Because you love with intention 💕",
  "Because you make me feel lucky every day.",

  "Because you make love feel easy.",
  "Because you’re gentle and strong.",
  "Because your kindness is real.",
  "Because you feel like home to my heart 🏡",
  "Because loving you feels like peace.",
  "Because you make everything feel okay.",
  "Because you care without conditions.",
  "Because you bring light into my life ✨",
  "Because you make my heart smile.",
  "Because you’re simply you — and that’s enough 🤍"
];

const loveBtn = document.getElementById("love-btn");
const loveMsg = document.getElementById("love-message");

loveBtn.addEventListener("click", () => {
  loveMsg.textContent = messages[Math.floor(Math.random() * messages.length)];
});

/* VALENTINE */
document.querySelectorAll(".yes-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".val-response").textContent =
      "I knew it 🤍 Happy Valentine’s Day, My lovee 💖";
  });
});

/* RING */
const ringBox = document.getElementById("ringBox");
ringBox.addEventListener("click", () => {
  ringBox.classList.toggle("open");
});
