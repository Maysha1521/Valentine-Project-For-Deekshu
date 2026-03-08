const video = document.getElementById("video");
const countdownEl = document.getElementById("countdown");
const shutter = document.querySelector(".shutter");
const ringFlash = document.getElementById("ringFlash");
const flipBtn = document.getElementById("flipBtn");

const canvas = document.getElementById("stripCanvas");
const saveBtn = document.getElementById("saveBtn");
const cameraWrapper = document.getElementById("cameraWrapper");
const result = document.getElementById("result");

let photos = [];
let stream;
let facingMode = "user";

/* START CAMERA */
async function startCamera() {
  if (stream) stream.getTracks().forEach(t => t.stop());

  stream = await navigator.mediaDevices.getUserMedia({
    video: { facingMode }
  });

  video.srcObject = stream;
  video.onloadedmetadata = () => startSequence();
}

startCamera();

/* CAMERA FLIP */
flipBtn.onclick = () => {
  facingMode = facingMode === "user" ? "environment" : "user";
  photos = [];
  startCamera();
};

/* PHOTO SEQUENCE */
async function startSequence() {
  for (let i = 0; i < 3; i++) {
    await countdown();
    await flash();
    capture();
  }
  finish();
}

/* COUNTDOWN */
function countdown() {
  return new Promise(resolve => {
    let n = 3;
    countdownEl.style.opacity = 1;
    countdownEl.textContent = n;

    const timer = setInterval(() => {
      n--;
      if (n === 0) {
        clearInterval(timer);
        countdownEl.style.opacity = 0;
        resolve();
      } else {
        countdownEl.textContent = n;
      }
    }, 1000);
  });
}

/* FLASH */
async function flash() {
  shutter.style.opacity = 1;
  setTimeout(() => shutter.style.opacity = 0, 120);

  if (facingMode === "user") {
    ringFlash.style.opacity = 0.8;
    setTimeout(() => ringFlash.style.opacity = 0, 150);
  } else {
    const track = stream.getVideoTracks()[0];
    const cap = track.getCapabilities();
    if (cap.torch) {
      await track.applyConstraints({ advanced: [{ torch: true }] });
      setTimeout(() => track.applyConstraints({ advanced: [{ torch: false }] }), 120);
    }
  }
}

/* CAPTURE */
function capture() {
  const c = document.createElement("canvas");
  c.width = video.videoWidth;
  c.height = video.videoHeight;
  c.getContext("2d").drawImage(video, 0, 0);
  photos.push(c);
}

/* FINISH */
function finish() {
  stream.getTracks().forEach(t => t.stop());
  cameraWrapper.style.display = "none";

  const w = 900;
  const h = 3 * 500 + 200;
  canvas.width = w;
  canvas.height = h;

  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, w, h);

  photos.forEach((p, i) => {
    ctx.drawImage(p, 50, 40 + i * 520, 800, 480);
  });

  const now = new Date();
  const stamp = now.toLocaleString("en-GB", {
    day: "2-digit", month: "2-digit", year: "2-digit",
    hour: "numeric", minute: "2-digit", hour12: true
  });

  ctx.fillStyle = "#444";
  ctx.font = "28px Poppins";
  ctx.fillText(stamp.replace(",", ""), 50, h - 60);

  saveBtn.href = canvas.toDataURL("image/png");
  result.classList.remove("hidden");
}
