let time = 15
let timerId;
let isRunning = true;

const timerElement = document.querySelector("#timer");
const messageElement = document.querySelector("#message");
const startButton = document.querySelector("#startButton");
const resetButton = document.querySelector("#resetButton");

function updateDisplay() {
  const minutes = String(Math.floor(time / 60)).padStart(2, "0");
  const seconds = String(time % 60).padStart(2, "0");
  timerElement.textContent = minutes + ":" + seconds;
}

startButton.addEventListener("click", function () {
  clearInterval(timerId);
  if (time > 0) {
    timerId = setInterval(function () {
      time = time - 1;
      updateDisplay();

      if (time <= 0) {
        if (isRunning === true) {
          isRunning = false;
          time = 3;
          updateDisplay();
          messageElement.textContent = "Take a break!";

        } else {
          clearInterval(timerId);
          isRunning = true;
          messageElement.textContent = "Back to work!";

        }
      }
    }, 1000);
  }
});

resetButton.addEventListener("click", function () {
  clearInterval(timerId);
  isRunning = true;
  time = 1500;
  updateDisplay();
  messageElement.textContent = "";
});
