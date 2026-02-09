let counter = 0;

const countInterval = setInterval(() => {
  console.log(counter);
  counter += 1;
  if (counter === 5) {
    clearInterval(countInterval);
    console.log("jajajaja 5");
  }
}, 1000);

const firstPulse = document.querySelector(".first-block");
const secondPulse = document.querySelector(".second-block");
const thirdPulse = document.querySelector(".third-block");
let isBig = false;

setInterval(() => {
  if (isBig) {
    firstPulse.style.width = "100px";
    secondPulse.style.width = "100px";
    thirdPulse.style.width = "100px";
    firstPulse.style.height = "100px";
    secondPulse.style.height = "100px";
    thirdPulse.style.height = "100px";
  } else {
    firstPulse.style.width = "200px";
    secondPulse.style.width = "200px";
    thirdPulse.style.width = "200px";
    firstPulse.style.height = "200px";
    secondPulse.style.height = "200px";
    thirdPulse.style.height = "200px";
  }
  firstPulse.style.transform = isBig ? "scale(1.2)" : "scale(1)";
  secondPulse.style.transform = isBig ? "scale(1.2)" : "scale(1)";
  thirdPulse.style.transform = isBig ? "scale(1.2)" : "scale(1)";
  isBig = !isBig;
}, 1000);

let score = 0;
let clicks = 0;
let timeLeft = 10;

const target = document.getElementById("target");
const scoreEl = document.getElementById("score");
const clicksEl = document.getElementById("clicks");
const timeEl = document.getElementById("time");
const gameArea = document.getElementById("gameArea");

target.addEventListener("click", () => {
  score++;
  clicks++;
  scoreEl.textContent = score;
  clicksEl.textContent = clicks;
});

const timer = setInterval(() => {
  timeLeft--;
  timeEl.textContent = timeLeft;

  const maxX = gameArea.clientWidth - target.offsetWidth;
  const maxY = gameArea.clientHeight - target.offsetHeight;

  target.style.left = Math.random() * maxX + "px";
  target.style.top = Math.random() * maxY + "px";

  if (timeLeft === 0) {
    clearInterval(timer);
    target.disabled = true;
    alert(`Гру завершено! Очки: ${score}, Натисків: ${clicks}`);
  }
}, 1000);

function startTimer() {
  const seconds = document.getElementById("timeInput").value;

  if (seconds <= 0) {
    alert("Введіть коректний час!");
    return;
  }

  setTimeout(() => {
    alert("Час вийшов!");
  }, seconds * 1000);
}