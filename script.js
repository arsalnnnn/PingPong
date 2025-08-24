const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreLimitSelect = document.getElementById("scoreLimit");
const restartBtn = document.getElementById("restartBtn");
const pauseBtn = document.getElementById("pauseBtn");

let paddleHeight = 100;
let paddleWidth = 10;
let playerSpeed = 7;

let player1Y = (canvas.height - paddleHeight) / 2;
let player2Y = (canvas.height - paddleHeight) / 2;

let ballX = canvas.width / 2;
let ballY = canvas.height / 2;
let ballRadius = 10;
let ballSpeedX = 5;
let ballSpeedY = 5;
let speedIncrement = 0.5;

let player1Score = 0;
let player2Score = 0;
let scoreLimit = parseInt(scoreLimitSelect.value);
let gameOver = false;
let isPaused = false;

let keys = {};

document.addEventListener("keydown", (e) => (keys[e.key] = true));
document.addEventListener("keyup", (e) => (keys[e.key] = false));

scoreLimitSelect.addEventListener("change", () => {
  scoreLimit = parseInt(scoreLimitSelect.value);
});

restartBtn.addEventListener("click", () => {
  player1Score = 0;
  player2Score = 0;
  gameOver = false;
  isPaused = false;
  resetBall();
});

pauseBtn.addEventListener("click", () => {
  isPaused = !isPaused;
});

function drawRect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function drawCircle(x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.closePath();
  ctx.fill();
}

function drawText(text, x, y, color, font = "32px Arial") {
  ctx.fillStyle = color;
  ctx.font = font;
  ctx.fillText(text, x, y);
}

function resetBall() {
  ballX = canvas.width / 2;
  ballY = canvas.height / 2;
  ballSpeedX = 5 * (Math.random() > 0.5 ? 1 : -1);
  ballSpeedY = 5 * (Math.random() > 0.5 ? 1 : -1);
}

function update() {
  if (gameOver || isPaused) return;

  if (keys["w"] && player1Y > 0) player1Y -= playerSpeed;
  if (keys["s"] && player1Y + paddleHeight < canvas.height) player1Y += playerSpeed;
  if (keys["ArrowUp"] && player2Y > 0) player2Y -= playerSpeed;
  if (keys["ArrowDown"] && player2Y + paddleHeight < canvas.height) player2Y += playerSpeed;

  ballX += ballSpeedX;
  ballY += ballSpeedY;

  if (ballY - ballRadius < 0 || ballY + ballRadius > canvas.height) {
    ballSpeedY = -ballSpeedY;
  }

  if (
    ballX - ballRadius < paddleWidth &&
    ballY > player1Y &&
    ballY < player1Y + paddleHeight
  ) {
    ballSpeedX = -ballSpeedX;
    increaseSpeed();
  }

  if (
    ballX + ballRadius > canvas.width - paddleWidth &&
    ballY > player2Y &&
    ballY < player2Y + paddleHeight
  ) {
    ballSpeedX = -ballSpeedX;
    increaseSpeed();
  }

  if (ballX < 0) {
    player2Score++;
    checkGameOver();
    resetBall();
  } else if (ballX > canvas.width) {
    player1Score++;
    checkGameOver();
    resetBall();
  }
}

function increaseSpeed() {
  ballSpeedX += ballSpeedX > 0 ? speedIncrement : -speedIncrement;
  ballSpeedY += ballSpeedY > 0 ? speedIncrement : -speedIncrement;
}

function checkGameOver() {
  if (player1Score >= scoreLimit || player2Score >= scoreLimit) {
    gameOver = true;
  }
}

function render() {
  drawRect(0, 0, canvas.width, canvas.height, "white");
  drawRect(0, player1Y, paddleWidth, paddleHeight, "blue");
  drawRect(canvas.width - paddleWidth, player2Y, paddleWidth, paddleHeight, "red");
  drawCircle(ballX, ballY, ballRadius, "black");
  drawText(player1Score, canvas.width / 4, 50, "blue");
  drawText(player2Score, (canvas.width * 3) / 4, 50, "red");

  if (gameOver) {
    const winner = player1Score > player2Score ? "Player 1" : "Player 2";
    drawText(`${winner} Wins!`, canvas.width / 2 - 100, canvas.height / 2, "green", "40px Arial");
  }
}

function game() {
  update();
  render();
}

setInterval(game, 1000 / 60);
