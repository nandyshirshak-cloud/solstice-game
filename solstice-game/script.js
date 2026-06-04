let light = 50;
let time = 0;

const lightText = document.getElementById("light");
const timeText = document.getElementById("time");
const status = document.getElementById("status");
const btn = document.getElementById("collect");

// Game loop (darkness grows over time)
setInterval(() => {
  time++;

  light -= 2; // darkness consumes light

  if (time % 10 < 5) {
    timeText.innerText = "Day 🌞";
  } else {
    timeText.innerText = "Night 🌙";
  }

  updateGame();

}, 1000);

// Player action
btn.addEventListener("click", () => {
  light += 10;
  updateGame();
});

function updateGame() {
  lightText.innerText = light;

  if (light <= 0) {
    status.innerText = "🌑 Darkness consumed the world... Restart to try again.";
    light = 0;
  } else if (light > 120) {
    status.innerText = "⚖️ Perfect Solstice Balance achieved!";
  } else {
    status.innerText = "Maintain balance between light and darkness...";
  }
}