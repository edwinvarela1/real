const game = document.getElementById("game");

let currentBlock = null;
let stackHeight = 0;
let direction = 1;
let speed = 2;
let blockWidth = 100;
let posX = 0;

function createBlock() {
  const block = document.createElement("div");
  block.classList.add("block");
  block.style.width = blockWidth + "px";
  block.style.bottom = stackHeight + "px";
  block.style.left = "0px";
  game.appendChild(block);
  return block;
}

function moveBlock() {
  if (!currentBlock) return;

  posX += speed * direction;

  if (posX + blockWidth > 300 || posX < 0) {
    direction *= -1;
  }

  currentBlock.style.left = posX + "px";
}

function placeBlock() {
  if (!currentBlock) return;

  const prevBlock = game.children[game.children.length - 2];

  if (prevBlock) {
    const prevX = prevBlock.offsetLeft;
    const diff = Math.abs(prevX - posX);

    if (diff > blockWidth) {
      alert("¡Se cayó el edificio! Altura: " + (stackHeight / 30));
      location.reload();
      return;
    }

    blockWidth -= diff;
    currentBlock.style.width = blockWidth + "px";
    posX = Math.max(prevX, posX);
    currentBlock.style.left = posX + "px";
  }

  stackHeight += 30;
  currentBlock = createBlock();
}

function gameLoop() {
  moveBlock();
  requestAnimationFrame(gameLoop);
}

// iniciar juego
currentBlock = createBlock();
gameLoop();

document.addEventListener("click", placeBlock);