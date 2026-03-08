const storyText = document.getElementById("storyText");
const storySection = document.getElementById("story");
const transition = document.getElementById("transition");
const hub = document.getElementById("hub");

/* Story content (UNCHANGED) */
const storyScreens = [
  "Hi <strong>Dee</strong>.",
  "I made something special for you.<br><br>Not because it’s Valentine’s Day.<br>But because <strong>YOU DESRVE SPECIAL!</strong>.",
  "Out of everyone in this world,<br>You’re the only person who gets to see this.<br><br>Well That's Obvious....<br><br><strong>This Site is made JUST FOR YOU!</strong>",
  "There’s something about your smile<br><br><strong>that stays in my head longer than it should.</strong>",
  "You don’t even try,<br>and still you make people feel comfortable.",
  "You don’t just make me happy.<br><br><strong>You make me calm.</strong>",
  "I don’t love you because of moments.<br><br>I love you because <strong>You turn my life into something beautiful</strong>.",
  "And I don’t say this enough…<br><strong>you matter more than you realize.</strong>",
  "So I made this,<br>just to remind you of that.",
  "I hope this little corner of the internet makes you smile,<br><br>because that’s all I want to do.",
  "Happy Valentine’s Day, <strong>Dee</strong> 🥹🧿🫂❤️🫶🏻"
];

let index = 0;
let interval;

/* Check if story already played */
const storyAlreadyPlayed = sessionStorage.getItem("storyPlayed");

if (sessionStorage.getItem("storyPlayed")) {
  window.location.href = "hub.html";
}

 else {
  startStory();
}

/* Story functions */
function startStory() {
  showNext();
  interval = setInterval(showNext, 6000);
}

function showNext() {
  storyText.style.opacity = 0;

  setTimeout(() => {
    if (index < storyScreens.length) {
      storyText.innerHTML = storyScreens[index];
      storyText.style.opacity = 1;
      index++;
    } else {
      endStory();
      clearInterval(interval);
    }
  }, 1200);
}

function endStory() {
  // Mark story as played
  sessionStorage.setItem("storyPlayed", "true");

  // Smooth transition to new hub
  window.location.href = "hub.html";
}


/* Transition → Hub */
function openHub() {
  transition.style.display = "none";
  /*hub.classList.remove("hidden");*/
}
