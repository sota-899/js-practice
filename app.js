let time = 10
let timerId;

const timerElement = document.querySelector("#timer");
const messageElement = document.querySelector("#message");
const startButton = document.querySelector("#startButton");
const resetButton = document.querySelector("#resetButton");

startButton.addEventListener("click", function () {
  timerId = setInterval(function () {
    time = time - 1;
    timerElement.textContent = time;

    if (time <= 0) {
      clearInterval(timerId);
      messageElement.textContent = "終わり！";
    }
  }, 1000);
  });

  resetButton.addEventListener("click", function () {
    clearInterval(timerId);
    time = 10;
    timerElement.textContent = time;
    messageElement.textContent = "";
});
