let backgroundImage;
let spriteSheet;
let spriteData;
let flameImage;
let flameData;
let fireballSheet;
let fireballData;
let launcherSound;
let edgeExplosionSound;
let idleFrames = [];
let runFrames = [];
let attackFrames = [];
let flameTimeline = [];
let flameAttachments = {};
let fireballFrames = [];
let fireballs = [];
let attackStartedAt = -1;
let backgroundOffset = 0;
let playerX = 0;
let trackingX = 0;
let animationStartedAt = 0;
let edgeEffectStartedAt = -1;
let edgeEffectX = 0;
let currentState = "Idle";
let facingLeft = false;
let wasTouchingEdge = false;

const SCROLL_SPEED = 360;
const CHARACTER_HEIGHT_RATIO = 0.28;
const FIREBALL_SPEED = 720;
const FIREBALL_FRAME_RATE = 18;
const FIREBALL_HEIGHT_RATIO = 0.3;
const ATTACK_FRAME_RATE = 12;
// flame1.json provides attachment sizes and timing; crops map one-to-one in Sek order.
const FLAME_ATLAS_REGIONS = [
  { x: 373, y: 863, w: 23, h: 41 },
  { x: 1182, y: 1386, w: 46, h: 32, rotated: true },
  { x: 6, y: 6, w: 62, h: 39, rotated: true },
  { x: 256, y: 404, w: 84, h: 53, rotated: true },
  { x: 290, y: 6, w: 68, h: 100 },
  { x: 203, y: 114, w: 84, h: 105 },
  { x: 253, y: 464, w: 104, h: 107 },
  { x: 253, y: 575, w: 126, h: 152 },
  { x: 203, y: 225, w: 158, h: 169 },
  { x: 1055, y: 408, w: 212, h: 183 },
  { x: 855, y: 376, w: 196, h: 258, rotated: true },
  { x: 366, y: 21, w: 208, h: 299, rotated: true },
  { x: 627, y: 256, w: 224, h: 335, rotated: true },
  { x: 666, y: 639, w: 242, h: 352, rotated: true },
  { x: 37, y: 731, w: 333, h: 259 },
  { x: 1105, y: 1033, w: 277, h: 297, rotated: true },
  { x: 1105, y: 1571, w: 292, h: 259, rotated: true },
  { x: 400, y: 679, w: 262, h: 311 },
  { x: 3, y: 398, w: 246, h: 328 },
  { x: 1105, y: 595, w: 233, h: 285 },
  { x: 383, y: 324, w: 240, h: 264 },
  { x: 3, y: 49, w: 195, h: 218 },
  { x: 936, y: 658, w: 131, h: 148 },
  { x: 203, y: 19, w: 82, h: 84 },
  { x: 291, y: 140, w: 49, h: 81, rotated: true },
  { x: 628, y: 596, w: 27, h: 77, rotated: true },
];

function preload() {
  backgroundImage = loadImage("assets/bg.png");
  spriteSheet = loadImage("assets/spritesheet.png");
  spriteData = loadJSON("assets/spritesheet.json");
  flameImage = loadImage("assets/flame1.png");
  flameData = loadJSON("assets/flame1.json");
  fireballSheet = loadImage("assets/fireball_spritesheet.png");
  fireballData = loadJSON("assets/fireball_spritesheet.json");
  launcherSound = loadSound("assets/launcher5.mp3");
  edgeExplosionSound = loadSound("assets/small_explosion1.mp3");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  pixelDensity(1);
  noSmooth();

  idleFrames = getAnimationFrames("Idle");
  runFrames = getAnimationFrames("Run");
  attackFrames = getAnimationFrames("Attack");
  flameTimeline = flameData.animations.animation.slots.Sek_00001.attachment;
  flameAttachments = flameData.skins[0].attachments.Sek_00001;
  fireballFrames = Object.entries(fireballData.frames)
    .sort(([nameA], [nameB]) => Number.parseInt(nameA, 10) - Number.parseInt(nameB, 10))
    .map(([, data]) => data.frame);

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
  const edgeSide =
    nextWorldX <= halfCharacterWidth + 0.01
      ? "left"
      : nextWorldX >= tileWidth * 3 - halfCharacterWidth - 0.01
        ? "right"
        : null;
  const enteredEdge = edgeSide !== null && !wasTouchingEdge;

  backgroundOffset = constrain(
    nextWorldX - trackingX,
    0,
    maxCameraOffset
  );
  playerX = nextWorldX - backgroundOffset;
  wasTouchingEdge = edgeSide !== null;
  if (enteredEdge) {
    edgeEffectStartedAt = millis();
    edgeEffectX =
      playerX + (edgeSide === "left" ? 1 : -1) * halfCharacterWidth * 0.55;
    edgeExplosionSound.play();
  }

  const moving = direction !== 0;
  const now = millis();
  const attackDuration = (attackFrames.length / ATTACK_FRAME_RATE) * 1000;
  const attacking =
    attackStartedAt >= 0 && now - attackStartedAt < attackDuration;
  if (attackStartedAt >= 0 && !attacking) {
    attackStartedAt = -1;
  }
  const nextState = attacking ? "Attack" : moving ? "Run" : "Idle";

  if (nextState !== currentState) {
    currentState = nextState;
    animationStartedAt = attacking ? attackStartedAt : now;
  }

  if (moving) {
    facingLeft = direction < 0;
  }

  drawScrollingBackground();
  if (attacking) {
    drawCharacter(attackFrames, ATTACK_FRAME_RATE, false);
  } else {
    drawCharacter(moving ? runFrames : idleFrames, moving ? 12 : 5);
  }
  drawFireballs();
  drawEdgeEffect();
  drawControls();
}

function keyPressed(event) {
  if (keyCode === 65 || keyCode === 68 || keyCode === 32) {
    userStartAudio();
  }

  if (keyCode === 32) {
    if (!event?.repeat) {
      launchFireball();
    }
    return false;
  }
}

function launchFireball() {
  const direction = getShotDirection();
  attackStartedAt = attackFrames.length > 0 ? millis() : -1;
  if (attackStartedAt >= 0) {
    animationStartedAt = attackStartedAt;
  }
  launcherSound.play();
  const characterHeight = height * CHARACTER_HEIGHT_RATIO;
  const frame = fireballFrames[0];
  const fireballHeight = characterHeight * FIREBALL_HEIGHT_RATIO;
  const fireballWidth = fireballHeight * (frame.w / frame.h);

  fireballs.push({
    worldX:
      backgroundOffset +
      playerX +
      direction * (getCharacterHalfWidth() + fireballWidth * 0.15),
    yRatio: 0.82 - (characterHeight * 0.55) / height,
    direction,
    startedAt: millis(),
  });
}

function getShotDirection() {
  const movingLeft = keyIsDown(65);
  const movingRight = keyIsDown(68);

  if (movingLeft !== movingRight) {
    return movingLeft ? -1 : 1;
  }
  return facingLeft ? -1 : 1;
}

function drawFireballs() {
  const elapsedSeconds = deltaTime / 1000;

  for (let i = fireballs.length - 1; i >= 0; i -= 1) {
    const fireball = fireballs[i];
    fireball.worldX += fireball.direction * FIREBALL_SPEED * elapsedSeconds;

    const screenX = fireball.worldX - backgroundOffset;
    const frameIndex =
      Math.floor(((millis() - fireball.startedAt) / 1000) * FIREBALL_FRAME_RATE) %
      fireballFrames.length;
    const frame = fireballFrames[frameIndex];
    const fireballHeight = height * CHARACTER_HEIGHT_RATIO * FIREBALL_HEIGHT_RATIO;
    const fireballWidth = fireballHeight * (frame.w / frame.h);

    if (
      screenX + fireballWidth / 2 < 0 ||
      screenX - fireballWidth / 2 > width
    ) {
      fireballs.splice(i, 1);
      continue;
    }

    push();
    translate(screenX, height * fireball.yRatio);
    if (fireball.direction > 0) {
      scale(-1, 1);
    }
    image(
      fireballSheet,
      -fireballWidth / 2,
      -fireballHeight / 2,
      fireballWidth,
      fireballHeight,
      frame.x,
      frame.y,
      frame.w,
      frame.h
    );
    pop();
  }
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

function drawCharacter(frames, framesPerSecond, loop = true) {
  const elapsedFrames = Math.floor(
    ((millis() - animationStartedAt) / 1000) * framesPerSecond
  );
  const frameIndex = loop
    ? elapsedFrames % frames.length
    : Math.min(elapsedFrames, frames.length - 1);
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

function drawEdgeEffect() {
  if (edgeEffectStartedAt < 0) {
    return;
  }

  const elapsed = (millis() - edgeEffectStartedAt) / 1000;
  const frame = getFlameFrame(elapsed);
  if (!frame) {
    edgeEffectStartedAt = wasTouchingEdge ? millis() : -1;
    return;
  }

  const characterHeight = height * CHARACTER_HEIGHT_RATIO;
  const scaleFactor = (characterHeight / 177) * 0.3;
  const region = frame.region;
  const sourceWidth = region.rotated ? region.h : region.w;
  const sourceHeight = region.rotated ? region.w : region.h;
  const attachmentScale = Math.min(
    frame.width / sourceWidth,
    frame.height / sourceHeight
  );
  const drawWidth = sourceWidth * attachmentScale * scaleFactor;
  const drawHeight = sourceHeight * attachmentScale * scaleFactor;
  const groundY = height * 0.82;

  push();
  translate(edgeEffectX, groundY - drawHeight / 2);
  if (region.rotated) {
    rotate(HALF_PI);
    image(
      flameImage,
      -drawHeight / 2,
      -drawWidth / 2,
      drawHeight,
      drawWidth,
      region.x,
      region.y,
      region.w,
      region.h
    );
  } else {
    image(
      flameImage,
      -drawWidth / 2,
      -drawHeight / 2,
      drawWidth,
      drawHeight,
      region.x,
      region.y,
      region.w,
      region.h
    );
  }
  pop();
}

function getFlameFrame(elapsed) {
  let attachmentName = null;

  for (const event of flameTimeline) {
    if ((event.time ?? 0) > elapsed) {
      break;
    }
    attachmentName = event.name;
  }

  if (!attachmentName) {
    return null;
  }

  const frameNumber = Number(attachmentName.slice(-5));
  const attachment = flameAttachments[attachmentName];
  return {
    width: attachment.width,
    height: attachment.height,
    region: FLAME_ATLAS_REGIONS[frameNumber - 1],
  };
}

function drawControls() {
  push();
  noStroke();
  fill(0, 0, 0, 125);
  rect(20, 20, 220, 48, 10);
  fill(255);
  textSize(14);
  textAlign(LEFT, CENTER);
  text("A / D: Move   Shift: 3x", 36, 37);
  text("Space: Fire", 36, 55);
  pop();
}

function windowResized() {
  const oldTileWidth = getBackgroundTileWidth();
  const worldProgress = (backgroundOffset + playerX) / oldTileWidth;
  const screenProgress = playerX / width;
  const trackingProgress = trackingX / width;
  const effectProgress = edgeEffectX / width;
  resizeCanvas(windowWidth, windowHeight);
  const tileWidth = getBackgroundTileWidth();
  const halfCharacterWidth = getCharacterHalfWidth();
  const worldX = constrain(
    worldProgress * tileWidth,
    halfCharacterWidth,
    tileWidth * 3 - halfCharacterWidth
  );
  trackingX = width * trackingProgress;
  edgeEffectX = width * effectProgress;
  playerX = width * screenProgress;
  backgroundOffset = constrain(worldX - playerX, 0, Math.max(0, tileWidth * 3 - width));
  playerX = worldX - backgroundOffset;
}
