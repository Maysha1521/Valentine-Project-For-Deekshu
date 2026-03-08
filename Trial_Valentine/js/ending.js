const storyText = document.getElementById("storyText");

const endingScreens = [
  "Before you close this…",
  "If you’ve reached here,<br>it means you’ve seen every little piece I tried to put together.",
  "The photos.<br>The memories.<br>The games.<br>The words I don’t always say.",
  "This wasn’t just a website.",
  "It was my way of keeping the moments that matter to me… safe.",
  "Every page has a feeling behind it.<br>And somehow, all of them lead back to you.",
  "I don’t know what life will look like years from now…",
  "But I know meeting you changed something in me<br>in the best way.",
  "You made normal days feel lighter.<br>And difficult days feel easier.",
  "And if someday we ever come back and see this again…",
  "I hope we’re still smiling.<br>Still laughing.<br>Still creating new memories.",
  "Happy Valentine’s Day, Dee ❤️",
  "<span style='font-family: Inter; font-size: 0.9rem; opacity: 0.7;'>Made with love — Your Mayy!</span>"
];

let index = 0;

function startEnding() {
  showNext();
  setInterval(showNext, 6000);
}

function showNext() {
  storyText.style.opacity = 0;

  setTimeout(() => {
    if (index < endingScreens.length) {
      storyText.innerHTML = endingScreens[index];
      storyText.style.opacity = 1;
      index++;
    }
  }, 1200);
}

startEnding();
