// 背景動畫 - 流動漸層
const canvas = document.getElementById("background");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let gradientShift = 0;

function drawBackground() {
  let gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, `hsl(${gradientShift}, 100%, 50%)`);
  gradient.addColorStop(1, `hsl(${(gradientShift+90)%360}, 100%, 50%)`);

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  gradientShift = (gradientShift + 1) % 360;
  requestAnimationFrame(drawBackground);
}

drawBackground();
