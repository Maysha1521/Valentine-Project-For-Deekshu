const envelope = document.getElementById("envelope");
const letterWrap = document.getElementById("letter");
const closeBtn = document.getElementById("closeLetter");
const container = document.getElementById("envelope-wrap");

envelope.addEventListener("click", () => {
  container.classList.add("open");
});

closeBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  container.classList.remove("open");
});
