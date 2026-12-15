let count = 0;

const countElement = document.querySelector("#count");
const countButton = document.querySelector("#countButton");

countButton.addEventListener("click", function () {
  count = count + 1;
  countElement.textContent = count;
});

const resetButton = document.querySelector("#resetButton");

resetButton.addEventListener("click", function () {
  count = 0;
  countElement.textContent = count;
});
const mokou = document.querySelector("#mokou");

mokou.addEventListener("click", function () {
  window.open("https://www.youtube.com/@mokoustream", "_blank");
});
const maina = document.querySelector("#マイナス")

maina.addEventListener("click", function () {
  count = count - 1;
  countElement.textContent = count;
});