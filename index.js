const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');
const speedDisplay = document.getElementById('speedDisplay');
const speedButtons = document.querySelectorAll('.speedBtn');

let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let speed = 1; // 🆕 default speed

// 🕒 Format time as 00:00:00.000
function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const milliseconds = ms % 1000;

  return (
    String(hours).padStart(2, '0') + ':' +
    String(minutes).padStart(2, '0') + ':' +
    String(seconds).padStart(2, '0') + '.' +
    String(milliseconds).padStart(3, '0')
  );
}

// ▶️ Start
startBtn.addEventListener('click', () => {
  startTime = Date.now() - elapsedTime / speed; // 🆕 adjust for current speed
  timerInterval = setInterval(() => {
    elapsedTime = (Date.now() - startTime) * speed; // 🆕 multiply by speed
    display.textContent = formatTime(elapsedTime);
  }, 10); // use 10ms for smoother milliseconds
  startBtn.disabled = true;
  startBtn.classList.add('opacity-50', 'cursor-not-allowed');
});

// ⏸️ Stop
stopBtn.addEventListener('click', () => {
  clearInterval(timerInterval);
  startBtn.disabled = false;
  startBtn.classList.remove('opacity-50', 'cursor-not-allowed');
});

// 🔁 Reset
resetBtn.addEventListener('click', () => {
  clearInterval(timerInterval);
  elapsedTime = 0;
  display.textContent = '00:00:00.000';
  startBtn.disabled = false;
  startBtn.classList.remove('opacity-50', 'cursor-not-allowed');
});

// ⚡ Change Speed
speedButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    speed = Number(btn.dataset.speed);
    speedDisplay.textContent = `Speed: ${speed}x`; // 🆕 update display

    // Optional: visually highlight selected speed button
    speedButtons.forEach(b => b.classList.remove('bg-blue-700'));
    btn.classList.add('bg-blue-700');
  });
});
