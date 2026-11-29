let backgroundImage;
let spriteSheet;
let spriteData;
let idleFrames = [];
let runFrames = [];
let backgroundOffset = 0;
let playerX = 0;
let trackingX = 0;
let animationStartedAt = 0;
let currentState = "Idle";
let facingLeft = false;

const SCROLL_SPEED = 360;
const CHARACTER_HEIGHT_RATIO = 0.28;

function preload() {
  backgroundImage = loadImage("assets/bg.png");
  spriteSheet = loadImage("assets/spritesheet.png");
  spriteData = loadJSON("assets/spritesheet.json");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  pixelDensity(1);
  noSmooth();

  idleFrames = getAnimationFrames("Idle");
  runFrames = getAnimationFrames("Run");

  const tileWidth = getBackgroundTileWidth();
  playerX = width / 3;
  trackingX = width / 3;
  backgroundOffset = getInitialBackgroundOffset(tileWidth);
}

function draw() {
  const requestedDirection = Number(keyIsDown(68)) - Number(keyIsDown(65));
  const speedMultiplier = keyIsDown(SHIFT) ? 3 : 1;
  const tileWidth = getBackgroundTileWidth();
  const maxCameraOffset = Math.max(0, tileWidth * 3 - width);
  const halfCharacterWidth = getCharacterHalfWidth();

  if (backgroundOffset <= 0 && requestedDirection > 0) {
    trackingX = width / 3;
  } else if (backgroundOffset >= maxCameraOffset && requestedDirection < 0) {
    trackingX = (width * 2) / 3;
  }

  const previousWorldX = backgroundOffset + playerX;
  const nextWorldX = constrain(
    previousWorldX +
      requestedDirection * SCROLL_SPEED * speedMultiplier * (deltaTime / 1000),
    halfCharacterWidth,
    tileWidth * 3 - halfCharacterWidth
  );
  const direction = Math.sign(nextWorldX - previousWorldX);

  backgroundOffset = constrain(
    nextWorldX - trackingX,
    0,
    maxCameraOffset
  );
  playerX = nextWorldX - backgroundOffset;
  const moving = direction !== 0;
  const nextState = moving ? "Run" : "Idle";

  if (nextState !== currentState) {
    currentState = nextState;
    animationStartedAt = millis();
  }

  if (moving) {
    facingLeft = direction < 0;
  }

  drawScrollingBackground();
  drawCharacter(moving ? runFrames : idleFrames, moving ? 12 : 5);
  drawControls();
}

function getAnimationFrames(prefix) {
  return Object.entries(spriteData.frames)
    .filter(([name]) => name.startsWith(`${prefix}_`))
    .sort(([nameA], [nameB]) => nameA.localeCompare(nameB))
    .map(([, data]) => data.frame);
}

function drawScrollingBackground() {
  const tileWidth = getBackgroundTileWidth();

  for (let tile = 0; tile < 3; tile += 1) {
    image(backgroundImage, tile * tileWidth - backgroundOffset, 0, tileWidth, height);
  }
}

function getCharacterHalfWidth() {
  const characterWidth =
    (height * CHARACTER_HEIGHT_RATIO * idleFrames[0].w) / idleFrames[0].h;
  return characterWidth / 2;
}

function getBackgroundTileWidth() {
  return (backgroundImage.width * height) / backgroundImage.height;
}

function getInitialBackgroundOffset(tileWidth) {
  return constrain(tileWidth * 1.5 - playerX, 0, Math.max(0, tileWidth * 3 - width));
}

function drawCharacter(frames, framesPerSecond) {
  const frameIndex =
    Math.floor(((millis() - animationStartedAt) / 1000) * framesPerSecond) %
    frames.length;
  const frame = frames[frameIndex];
  const characterHeight = height * CHARACTER_HEIGHT_RATIO;
  const characterWidth = characterHeight * (frame.w / frame.h);
  const groundY = height * 0.82;

  push();
  translate(playerX, groundY - characterHeight);
  if (facingLeft) {
    scale(-1, 1);
  }
  image(
    spriteSheet,
    -characterWidth / 2,
    0,
    characterWidth,
    characterHeight,
    frame.x,
    frame.y,
    frame.w,
    frame.h
  );
  pop();
}

function drawControls() {
  push();
  noStroke();
  fill(0, 0, 0, 125);
  rect(20, 20, 220, 48, 10);
  fill(255);
  textSize(16);
  textAlign(LEFT, CENTER);
  text("A / D: Move   Shift: 3x", 36, 44);
  pop();
}

function windowResized() {
  const oldTileWidth = getBackgroundTileWidth();
  const worldProgress = (backgroundOffset + playerX) / oldTileWidth;
  const screenProgress = playerX / width;
  const trackingProgress = trackingX / width;
  resizeCanvas(windowWidth, windowHeight);
  const tileWidth = getBackgroundTileWidth();
  const halfCharacterWidth = getCharacterHalfWidth();
  const worldX = constrain(
    worldProgress * tileWidth,
    halfCharacterWidth,
    tileWidth * 3 - halfCharacterWidth
  );
  trackingX = width * trackingProgress;
  playerX = width * screenProgress;
  backgroundOffset = constrain(worldX - playerX, 0, Math.max(0, tileWidth * 3 - width));
  playerX = worldX - backgroundOffset;
}
