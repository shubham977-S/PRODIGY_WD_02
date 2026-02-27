let timer = null;
let startTime = 0;
let elapsed = 0;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const laps = document.getElementById("laps");

function formatTime(ms) {
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const milliseconds = ms % 1000;

  return (
    String(hours).padStart(2, '0') + ":" +
    String(minutes).padStart(2, '0') + ":" +
    String(seconds).padStart(2, '0') + ":" +
    String(milliseconds).padStart(3, '0')
  );
}

function updateDisplay() {
  display.textContent = formatTime(elapsed);
}

startBtn.addEventListener("click", () => {
  if (!timer) {
    startTime = Date.now() - elapsed;

    timer = setInterval(() => {
      elapsed = Date.now() - startTime;
      updateDisplay();
    }, 10);

    display.classList.add("running");
    startBtn.disabled = true;
  }
});

pauseBtn.addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
  display.classList.remove("running");
  startBtn.disabled = false;
});

resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
  elapsed = 0;
  updateDisplay();
  laps.innerHTML = "";
  display.classList.remove("running");
  startBtn.disabled = false;
});

lapBtn.addEventListener("click", () => {
  if (elapsed > 0) {
    const li = document.createElement("li");
    li.textContent = formatTime(elapsed);
    laps.appendChild(li);
  }
});

updateDisplay();