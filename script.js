const music = document.getElementById("bgMusic");
const playBtn = document.getElementById("playBtn");

const start = async () => {
  try {
    await music.play();
    playBtn.hidden = true;
  } catch {
    playBtn.hidden = false;
  }
};

window.addEventListener("load", () => {
  start();
});

playBtn.addEventListener("click", () => {
  start();
});

document.addEventListener(
  "pointerdown",
  () => {
    if (music.paused) start();
  },
  { once: true }
);
