const frog = document.getElementById("frog");
const pad = document.querySelector(".pad");
const scoreDisplay = document.getElementById("score");

let holding = false;
let jumpPower = 0;
let frogBottom = 80;
let score = 0;
let jumped = false;

// Hold to charge jump
function startHold() {
  holding = true;
  frog.style.transform = "scaleY(0.7)";
  jumpPower = 0;

  const charge = setInterval(() => {
    if (!holding) {
      clearInterval(charge);
    } else if (jumpPower < 14) {
      jumpPower += 0.5;
    }
  }, 20);
}

// Release to jump
function jump() {
  holding = false;
  frog.style.transform = "scaleY(1)";
  jumped = true;

  let velocity = jumpPower;

  const jumpInterval = setInterval(() => {
    velocity -= 0.8;
    frogBottom += velocity;

    if (frogBottom <= 0) {
      splash();
      clearInterval(jumpInterval);
    }

    frog.style.bottom = frogBottom + "px";

    checkLanding(jumpInterval);
  }, 20);
}

// Landing logic
function checkLanding(interval) {
  const frogRect = frog.getBoundingClientRect();
  const padRect = pad.getBoundingClientRect();

  if (
    frogRect.bottom >= padRect.top &&
    frogRect.right > padRect.left &&
    frogRect.left < padRect.right &&
    frogBottom <= 90 &&
    jumped
  ) {
    frogBottom = 80;
    frog.style.bottom = frogBottom + "px";
    score++;
    scoreDisplay.innerText = score;
    jumped = false;
    clearInterval(interval);
  }
}

// Splash = game over
function splash() {
  frog.innerText = "💦";
  setTimeout(() => {
    alert("SPLASH! 💦\nScore: " + score);
    location.reload();
  }, 500);
}


