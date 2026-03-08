const photoMessages = {
  "assets/photos/AnnualFunction2026.jpg": "The Day You Made Me really Proudd!🥹🧿",
  "assets/photos/Navratri2.jpg": "One Of My Favourite Pictures Of Uss!🤌🏻🤌🏻",
  "assets/photos/ChaiDate.jpg": "Uss and our never ending Chai Dates!☕️",
  "assets/photos/DrivingSelfie.jpg": "Fun Day with Myy Cutiee!🥹",
  "assets/photos/Hehehe.jpg": "Being with you is what I always want!🥹🫂💕",
  "assets/photos/Pool.jpg": "The Day we will remember forever!😋🤌🏻❤️",
  "assets/photos/MarineDrive.jpg": "Sitting with my hand on your waist, Better Than Drugs!🥹🤌🏻",
  "assets/photos/Navratri1.jpg": "Thiss Pcturee!🤌🏻🤌🏻🤌🏻🤌🏻🤌🏻🤌🏻🤌🏻🤌🏻🤌🏻"
};

const photos = [
  "assets/photos/AnnualFunction2026.jpg",
  "assets/photos/Navratri2.jpg",
  "assets/photos/ChaiDate.jpg",
  "assets/photos/DrivingSelfie.jpg",
  "assets/photos/Hehehe.jpg",
  "assets/photos/Pool.jpg",
  "assets/photos/MarineDrive.jpg",
  "assets/photos/Navratri1.jpg"
];

let first = null;
let second = null;
let lock = false;
let matches = 0;

function startGame() {
  const game = document.getElementById("game");
  const message = document.getElementById("messageBox");

  game.innerHTML = "";
  message.style.display = "none";
  matches = 0;

  const cards = [...photos, ...photos].sort(() => 0.5 - Math.random());

  cards.forEach(photo => {
    const card = document.createElement("div");
    card.className = "card";

    const inner = document.createElement("div");
    inner.className = "inner";

    const front = document.createElement("div");
    front.className = "front";

    const back = document.createElement("div");
    back.className = "back";
    back.style.backgroundImage = `url(${photo})`;

    inner.appendChild(front);
    inner.appendChild(back);
    card.appendChild(inner);
    game.appendChild(card);

    card.addEventListener("click", () => {
      if (lock || card.classList.contains("flip")) return;

      card.classList.add("flip");

      if (!first) {
        first = { card, photo };
      } else {
        second = { card, photo };
        lock = true;

if (first.photo === second.photo) {
  // show short message for this photo
  const text = photoMessages[first.photo];
  const msg = document.createElement("div");
  msg.className = "matchMessage";
  msg.innerText = text;
  document.body.appendChild(msg);

  setTimeout(() => msg.classList.add("show"), 50);

  setTimeout(() => {
    msg.classList.remove("show");
    setTimeout(() => msg.remove(), 400);
  }, 2000);

  matches++;
  first = null;
  second = null;
  lock = false;

  if (matches === 8) {
    setTimeout(() => {
      document.getElementById("messageBox").style.display = "block";
      document.getElementById("finalParagraph").style.display = "block";
    }, 800);
  }
} else {
          setTimeout(() => {
            first.card.classList.remove("flip");
            second.card.classList.remove("flip");
            first = null;
            second = null;
            lock = false;
          }, 650);
        }
      }
    });
  });
}

startGame();
