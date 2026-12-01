let backgroundImage;  // 宣告並設定此區域變數或常數
let spriteSheet;  // 宣告並設定此區域變數或常數
let spriteData;  // 宣告並設定此區域變數或常數
let flameImage;  // 宣告並設定此區域變數或常數
let flameData;  // 宣告並設定此區域變數或常數
let fireballSheet;  // 宣告並設定此區域變數或常數
let fireballData;  // 宣告並設定此區域變數或常數
let launcherSound;  // 宣告並設定此區域變數或常數
let edgeExplosionSound;  // 宣告並設定此區域變數或常數
let idleFrames = [];  // 宣告並設定此區域變數或常數
let runFrames = [];  // 宣告並設定此區域變數或常數
let attackFrames = [];  // 宣告並設定此區域變數或常數
let flameTimeline = [];  // 宣告並設定此區域變數或常數
let flameAttachments = {};  // 宣告並設定此區域變數或常數
let fireballFrames = [];  // 宣告並設定此區域變數或常數
let fireballs = [];  // 宣告並設定此區域變數或常數
let attackStartedAt = -1;  // 宣告並設定此區域變數或常數
let backgroundOffset = 0;  // 宣告並設定此區域變數或常數
let playerX = 0;  // 宣告並設定此區域變數或常數
let trackingX = 0;  // 宣告並設定此區域變數或常數
let animationStartedAt = 0;  // 宣告並設定此區域變數或常數
let edgeEffectStartedAt = -1;  // 宣告並設定此區域變數或常數
let edgeEffectX = 0;  // 宣告並設定此區域變數或常數
let currentState = "Idle";  // 宣告並設定此區域變數或常數
let facingLeft = false;  // 宣告並設定此區域變數或常數
let wasTouchingEdge = false;  // 宣告並設定此區域變數或常數

const SCROLL_SPEED = 360;  // 宣告並設定此區域變數或常數
const CHARACTER_HEIGHT_RATIO = 0.28;  // 宣告並設定此區域變數或常數
const FIREBALL_SPEED = 720;  // 宣告並設定此區域變數或常數
const FIREBALL_FRAME_RATE = 18;  // 宣告並設定此區域變數或常數
const FIREBALL_HEIGHT_RATIO = 0.3;  // 宣告並設定此區域變數或常數
const ATTACK_FRAME_RATE = 12;  // 宣告並設定此區域變數或常數
// flame1.json 提供附著點尺寸與時間；裁切區域依照 Sek 順序逐一對應。
const FLAME_ATLAS_REGIONS = [  // 宣告並設定此區域變數或常數
  { x: 373, y: 863, w: 23, h: 41 },  // 設定後續物件或陣列項目
  { x: 1182, y: 1386, w: 46, h: 32, rotated: true },  // 設定後續物件或陣列項目
  { x: 6, y: 6, w: 62, h: 39, rotated: true },  // 設定後續物件或陣列項目
  { x: 256, y: 404, w: 84, h: 53, rotated: true },  // 設定後續物件或陣列項目
  { x: 290, y: 6, w: 68, h: 100 },  // 設定後續物件或陣列項目
  { x: 203, y: 114, w: 84, h: 105 },  // 設定後續物件或陣列項目
  { x: 253, y: 464, w: 104, h: 107 },  // 設定後續物件或陣列項目
  { x: 253, y: 575, w: 126, h: 152 },  // 設定後續物件或陣列項目
  { x: 203, y: 225, w: 158, h: 169 },  // 設定後續物件或陣列項目
  { x: 1055, y: 408, w: 212, h: 183 },  // 設定後續物件或陣列項目
  { x: 855, y: 376, w: 196, h: 258, rotated: true },  // 設定後續物件或陣列項目
  { x: 366, y: 21, w: 208, h: 299, rotated: true },  // 設定後續物件或陣列項目
  { x: 627, y: 256, w: 224, h: 335, rotated: true },  // 設定後續物件或陣列項目
  { x: 666, y: 639, w: 242, h: 352, rotated: true },  // 設定後續物件或陣列項目
  { x: 37, y: 731, w: 333, h: 259 },  // 設定後續物件或陣列項目
  { x: 1105, y: 1033, w: 277, h: 297, rotated: true },  // 設定後續物件或陣列項目
  { x: 1105, y: 1571, w: 292, h: 259, rotated: true },  // 設定後續物件或陣列項目
  { x: 400, y: 679, w: 262, h: 311 },  // 設定後續物件或陣列項目
  { x: 3, y: 398, w: 246, h: 328 },  // 設定後續物件或陣列項目
  { x: 1105, y: 595, w: 233, h: 285 },  // 設定後續物件或陣列項目
  { x: 383, y: 324, w: 240, h: 264 },  // 設定後續物件或陣列項目
  { x: 3, y: 49, w: 195, h: 218 },  // 設定後續物件或陣列項目
  { x: 936, y: 658, w: 131, h: 148 },  // 設定後續物件或陣列項目
  { x: 203, y: 19, w: 82, h: 84 },  // 設定後續物件或陣列項目
  { x: 291, y: 140, w: 49, h: 81, rotated: true },  // 設定後續物件或陣列項目
  { x: 628, y: 596, w: 27, h: 77, rotated: true },  // 設定後續物件或陣列項目
];  // 執行此行的程式處理內容

function preload() {  // 定義此功能函式
  backgroundImage = loadImage("assets/bg.png");  // 計算並更新變數值
  spriteSheet = loadImage("assets/spritesheet.png");  // 計算並更新變數值
  spriteData = loadJSON("assets/spritesheet.json");  // 計算並更新變數值
  flameImage = loadImage("assets/flame1.png");  // 計算並更新變數值
  flameData = loadJSON("assets/flame1.json");  // 計算並更新變數值
  fireballSheet = loadImage("assets/fireball_spritesheet.png");  // 計算並更新變數值
  fireballData = loadJSON("assets/fireball_spritesheet.json");  // 計算並更新變數值
  launcherSound = loadSound("assets/launcher5.mp3");  // 計算並更新變數值
  edgeExplosionSound = loadSound("assets/small_explosion1.mp3");  // 更新角色移動或邊界狀態
}  // 結束對應的區塊或資料內容

function setup() {  // 定義此功能函式
  createCanvas(windowWidth, windowHeight);  // 建立全螢幕繪圖畫布
  pixelDensity(1);  // 設定畫布像素密度
  noSmooth();  // 關閉繪圖平滑處理以保留像素風格

  idleFrames = getAnimationFrames("Idle");  // 計算並更新變數值
  runFrames = getAnimationFrames("Run");  // 計算並更新變數值
  attackFrames = getAnimationFrames("Attack");  // 計算並更新變數值
  flameTimeline = flameData.animations.animation.slots.Sek_00001.attachment;  // 計算並更新變數值
  flameAttachments = flameData.skins[0].attachments.Sek_00001;  // 計算並更新變數值
  fireballFrames = Object.entries(fireballData.frames)  // 計算並更新變數值
    .sort(([nameA], [nameB]) => Number.parseInt(nameA, 10) - Number.parseInt(nameB, 10))  // 串接並執行後續處理
    .map(([, data]) => data.frame);  // 呼叫函式並執行其處理內容

  const tileWidth = getBackgroundTileWidth();  // 宣告並設定此區域變數或常數
  playerX = width / 3;  // 計算並更新變數值
  trackingX = width / 3;  // 計算並更新變數值
  backgroundOffset = getInitialBackgroundOffset(tileWidth);  // 計算並更新變數值
}  // 結束對應的區塊或資料內容

function draw() {  // 定義此功能函式
  const requestedDirection = Number(keyIsDown(68)) - Number(keyIsDown(65));  // 宣告並設定此區域變數或常數
  const speedMultiplier = keyIsDown(SHIFT) ? 3 : 1;  // 宣告並設定此區域變數或常數
  const tileWidth = getBackgroundTileWidth();  // 宣告並設定此區域變數或常數
  const maxCameraOffset = Math.max(0, tileWidth * 3 - width);  // 宣告並設定此區域變數或常數
  const halfCharacterWidth = getCharacterHalfWidth();  // 宣告並設定此區域變數或常數

  if (backgroundOffset <= 0 && requestedDirection > 0) {  // 當條件成立時執行以下內容
    trackingX = width / 3;  // 計算並更新變數值
  } else if (backgroundOffset >= maxCameraOffset && requestedDirection < 0) {  // 開始對應的區塊或物件內容
    trackingX = (width * 2) / 3;  // 計算並更新變數值
  }  // 結束對應的區塊或資料內容

  const previousWorldX = backgroundOffset + playerX;  // 宣告並設定此區域變數或常數
  const nextWorldX = constrain(  // 宣告並設定此區域變數或常數
    previousWorldX +  // 執行此行的程式處理內容
      requestedDirection * SCROLL_SPEED * speedMultiplier * (deltaTime / 1000),  // 更新角色移動或邊界狀態
    halfCharacterWidth,  // 設定後續物件或陣列項目
    tileWidth * 3 - halfCharacterWidth  // 執行此行的程式處理內容
  );  // 呼叫函式並執行其處理內容
  const direction = Math.sign(nextWorldX - previousWorldX);  // 宣告並設定此區域變數或常數
  const edgeSide =  // 宣告並設定此區域變數或常數
    nextWorldX <= halfCharacterWidth + 0.01  // 執行此行的程式處理內容
      ? "left"  // 執行此行的程式處理內容
      : nextWorldX >= tileWidth * 3 - halfCharacterWidth - 0.01  // 執行此行的程式處理內容
        ? "right"  // 執行此行的程式處理內容
        : null;  // 執行此行的程式處理內容
  const enteredEdge = edgeSide !== null && !wasTouchingEdge;  // 宣告並設定此區域變數或常數

  backgroundOffset = constrain(  // 計算並更新變數值
    nextWorldX - trackingX,  // 設定後續物件或陣列項目
    0,  // 設定後續物件或陣列項目
    maxCameraOffset  // 執行此行的程式處理內容
  );  // 呼叫函式並執行其處理內容
  playerX = nextWorldX - backgroundOffset;  // 計算並更新變數值
  wasTouchingEdge = edgeSide !== null;  // 計算並更新變數值
  if (enteredEdge) {  // 當條件成立時執行以下內容
    edgeEffectStartedAt = millis();  // 更新角色移動或邊界狀態
    edgeEffectX =  // 更新角色移動或邊界狀態
      playerX + (edgeSide === "left" ? 1 : -1) * halfCharacterWidth * 0.55;  // 執行此行的程式處理內容
    edgeExplosionSound.play();  // 更新角色移動或邊界狀態
  }  // 結束對應的區塊或資料內容

  const moving = direction !== 0;  // 宣告並設定此區域變數或常數
  const now = millis();  // 宣告並設定此區域變數或常數
  const attackDuration = (attackFrames.length / ATTACK_FRAME_RATE) * 1000;  // 宣告並設定此區域變數或常數
  const attacking =  // 宣告並設定此區域變數或常數
    attackStartedAt >= 0 && now - attackStartedAt < attackDuration;  // 執行此行的程式處理內容
  if (attackStartedAt >= 0 && !attacking) {  // 當條件成立時執行以下內容
    attackStartedAt = -1;  // 計算並更新變數值
  }  // 結束對應的區塊或資料內容
  const nextState = attacking ? "Attack" : moving ? "Run" : "Idle";  // 宣告並設定此區域變數或常數

  if (nextState !== currentState) {  // 當條件成立時執行以下內容
    currentState = nextState;  // 計算並更新變數值
    animationStartedAt = attacking ? attackStartedAt : now;  // 計算並更新變數值
  }  // 結束對應的區塊或資料內容

  if (moving) {  // 當條件成立時執行以下內容
    facingLeft = direction < 0;  // 計算並更新變數值
  }  // 結束對應的區塊或資料內容

  drawScrollingBackground();  // 呼叫函式並執行其處理內容
  if (attacking) {  // 當條件成立時執行以下內容
    drawCharacter(attackFrames, ATTACK_FRAME_RATE, false);  // 呼叫函式並執行其處理內容
  } else {  // 開始對應的區塊或物件內容
    drawCharacter(moving ? runFrames : idleFrames, moving ? 12 : 5);  // 呼叫函式並執行其處理內容
  }  // 結束對應的區塊或資料內容
  drawFireballs();  // 呼叫函式並執行其處理內容
  drawEdgeEffect();  // 呼叫函式並執行其處理內容
  drawControls();  // 呼叫函式並執行其處理內容
}  // 結束對應的區塊或資料內容

function keyPressed(event) {  // 定義此功能函式
  if (keyCode === 65 || keyCode === 68 || keyCode === 32) {  // 當條件成立時執行以下內容
    userStartAudio();  // 啟用瀏覽器的音效播放權限
  }  // 結束對應的區塊或資料內容

  if (keyCode === 32) {  // 當條件成立時執行以下內容
    if (!event?.repeat) {  // 當條件成立時執行以下內容
      launchFireball();  // 呼叫函式並執行其處理內容
    }  // 結束對應的區塊或資料內容
    return false;  // 回傳計算結果並結束此函式
  }  // 結束對應的區塊或資料內容
}  // 結束對應的區塊或資料內容

function launchFireball() {  // 定義此功能函式
  const direction = getShotDirection();  // 宣告並設定此區域變數或常數
  attackStartedAt = attackFrames.length > 0 ? millis() : -1;  // 計算並更新變數值
  if (attackStartedAt >= 0) {  // 當條件成立時執行以下內容
    animationStartedAt = attackStartedAt;  // 計算並更新變數值
  }  // 結束對應的區塊或資料內容
  launcherSound.play();  // 呼叫函式並執行其處理內容
  const characterHeight = height * CHARACTER_HEIGHT_RATIO;  // 宣告並設定此區域變數或常數
  const frame = fireballFrames[0];  // 宣告並設定此區域變數或常數
  const fireballHeight = characterHeight * FIREBALL_HEIGHT_RATIO;  // 宣告並設定此區域變數或常數
  const fireballWidth = fireballHeight * (frame.w / frame.h);  // 宣告並設定此區域變數或常數

  fireballs.push({  // 開始對應的區塊或物件內容
    worldX:  // 設定物件屬性或區塊標籤
      backgroundOffset +  // 執行此行的程式處理內容
      playerX +  // 執行此行的程式處理內容
      direction * (getCharacterHalfWidth() + fireballWidth * 0.15),  // 設定後續物件或陣列項目
    yRatio: 0.82 - (characterHeight * 0.55) / height,  // 設定後續物件或陣列項目
    direction,  // 設定後續物件或陣列項目
    startedAt: millis(),  // 設定後續物件或陣列項目
  });  // 結束對應的區塊或資料內容
}  // 結束對應的區塊或資料內容

function getShotDirection() {  // 定義此功能函式
  const movingLeft = keyIsDown(65);  // 宣告並設定此區域變數或常數
  const movingRight = keyIsDown(68);  // 宣告並設定此區域變數或常數

  if (movingLeft !== movingRight) {  // 當條件成立時執行以下內容
    return movingLeft ? -1 : 1;  // 回傳計算結果並結束此函式
  }  // 結束對應的區塊或資料內容
  return facingLeft ? -1 : 1;  // 回傳計算結果並結束此函式
}  // 結束對應的區塊或資料內容

function drawFireballs() {  // 定義此功能函式
  const elapsedSeconds = deltaTime / 1000;  // 宣告並設定此區域變數或常數

  for (let i = fireballs.length - 1; i >= 0; i -= 1) {  // 重複執行迴圈中的內容
    const fireball = fireballs[i];  // 宣告並設定此區域變數或常數
    fireball.worldX += fireball.direction * FIREBALL_SPEED * elapsedSeconds;  // 執行此行的程式處理內容

    const screenX = fireball.worldX - backgroundOffset;  // 宣告並設定此區域變數或常數
    const frameIndex =  // 宣告並設定此區域變數或常數
      Math.floor(((millis() - fireball.startedAt) / 1000) * FIREBALL_FRAME_RATE) %  // 執行數學計算
      fireballFrames.length;  // 執行此行的程式處理內容
    const frame = fireballFrames[frameIndex];  // 宣告並設定此區域變數或常數
    const fireballHeight = height * CHARACTER_HEIGHT_RATIO * FIREBALL_HEIGHT_RATIO;  // 宣告並設定此區域變數或常數
    const fireballWidth = fireballHeight * (frame.w / frame.h);  // 宣告並設定此區域變數或常數

    if (  // 當條件成立時執行以下內容
      screenX + fireballWidth / 2 < 0 ||  // 執行此行的程式處理內容
      screenX - fireballWidth / 2 > width  // 執行此行的程式處理內容
    ) {  // 開始對應的區塊或物件內容
      fireballs.splice(i, 1);  // 呼叫函式並執行其處理內容
      continue;  // 跳到下一次迴圈
    }  // 結束對應的區塊或資料內容

    push();  // 暫存或恢復繪圖設定
    translate(screenX, height * fireball.yRatio);  // 移動繪製座標原點
    if (fireball.direction > 0) {  // 當條件成立時執行以下內容
      scale(-1, 1);  // 設定繪製內容的縮放比例
    }  // 結束對應的區塊或資料內容
    image(  // 繪製指定圖片與來源裁切區域
      fireballSheet,  // 設定後續物件或陣列項目
      -fireballWidth / 2,  // 設定後續物件或陣列項目
      -fireballHeight / 2,  // 設定後續物件或陣列項目
      fireballWidth,  // 設定後續物件或陣列項目
      fireballHeight,  // 設定後續物件或陣列項目
      frame.x,  // 設定後續物件或陣列項目
      frame.y,  // 設定後續物件或陣列項目
      frame.w,  // 設定後續物件或陣列項目
      frame.h  // 執行此行的程式處理內容
    );  // 呼叫函式並執行其處理內容
    pop();  // 暫存或恢復繪圖設定
  }  // 結束對應的區塊或資料內容
}  // 結束對應的區塊或資料內容

function getAnimationFrames(prefix) {  // 定義此功能函式
  return Object.entries(spriteData.frames)  // 回傳計算結果並結束此函式
    .filter(([name]) => name.startsWith(`${prefix}_`))  // 串接並執行後續處理
    .sort(([nameA], [nameB]) => nameA.localeCompare(nameB))  // 串接並執行後續處理
    .map(([, data]) => data.frame);  // 呼叫函式並執行其處理內容
}  // 結束對應的區塊或資料內容

function drawScrollingBackground() {  // 定義此功能函式
  const tileWidth = getBackgroundTileWidth();  // 宣告並設定此區域變數或常數

  for (let tile = 0; tile < 3; tile += 1) {  // 重複執行迴圈中的內容
    image(backgroundImage, tile * tileWidth - backgroundOffset, 0, tileWidth, height);  // 繪製指定圖片與來源裁切區域
  }  // 結束對應的區塊或資料內容
}  // 結束對應的區塊或資料內容

function getCharacterHalfWidth() {  // 定義此功能函式
  const characterWidth =  // 宣告並設定此區域變數或常數
    (height * CHARACTER_HEIGHT_RATIO * idleFrames[0].w) / idleFrames[0].h;  // 執行此行的程式處理內容
  return characterWidth / 2;  // 回傳計算結果並結束此函式
}  // 結束對應的區塊或資料內容

function getBackgroundTileWidth() {  // 定義此功能函式
  return (backgroundImage.width * height) / backgroundImage.height;  // 回傳計算結果並結束此函式
}  // 結束對應的區塊或資料內容

function getInitialBackgroundOffset(tileWidth) {  // 定義此功能函式
  return constrain(tileWidth * 1.5 - playerX, 0, Math.max(0, tileWidth * 3 - width));  // 回傳計算結果並結束此函式
}  // 結束對應的區塊或資料內容

function drawCharacter(frames, framesPerSecond, loop = true) {  // 定義此功能函式
  const elapsedFrames = Math.floor(  // 宣告並設定此區域變數或常數
    ((millis() - animationStartedAt) / 1000) * framesPerSecond  // 執行此行的程式處理內容
  );  // 呼叫函式並執行其處理內容
  const frameIndex = loop  // 宣告並設定此區域變數或常數
    ? elapsedFrames % frames.length  // 執行此行的程式處理內容
    : Math.min(elapsedFrames, frames.length - 1);  // 呼叫函式並執行其處理內容
  const frame = frames[frameIndex];  // 宣告並設定此區域變數或常數
  const characterHeight = height * CHARACTER_HEIGHT_RATIO;  // 宣告並設定此區域變數或常數
  const characterWidth = characterHeight * (frame.w / frame.h);  // 宣告並設定此區域變數或常數
  const groundY = height * 0.82;  // 宣告並設定此區域變數或常數

  push();  // 暫存或恢復繪圖設定
  translate(playerX, groundY - characterHeight);  // 移動繪製座標原點
  if (facingLeft) {  // 當條件成立時執行以下內容
    scale(-1, 1);  // 設定繪製內容的縮放比例
  }  // 結束對應的區塊或資料內容
  image(  // 繪製指定圖片與來源裁切區域
    spriteSheet,  // 設定後續物件或陣列項目
    -characterWidth / 2,  // 設定後續物件或陣列項目
    0,  // 設定後續物件或陣列項目
    characterWidth,  // 設定後續物件或陣列項目
    characterHeight,  // 設定後續物件或陣列項目
    frame.x,  // 設定後續物件或陣列項目
    frame.y,  // 設定後續物件或陣列項目
    frame.w,  // 設定後續物件或陣列項目
    frame.h  // 執行此行的程式處理內容
  );  // 呼叫函式並執行其處理內容
  pop();  // 暫存或恢復繪圖設定
}  // 結束對應的區塊或資料內容

function drawEdgeEffect() {  // 定義此功能函式
  if (edgeEffectStartedAt < 0) {  // 當條件成立時執行以下內容
    return;  // 結束此函式執行
  }  // 結束對應的區塊或資料內容

  const elapsed = (millis() - edgeEffectStartedAt) / 1000;  // 宣告並設定此區域變數或常數
  const frame = getFlameFrame(elapsed);  // 宣告並設定此區域變數或常數
  if (!frame) {  // 當條件成立時執行以下內容
    edgeEffectStartedAt = wasTouchingEdge ? millis() : -1;  // 更新角色移動或邊界狀態
    return;  // 結束此函式執行
  }  // 結束對應的區塊或資料內容

  const characterHeight = height * CHARACTER_HEIGHT_RATIO;  // 宣告並設定此區域變數或常數
  const scaleFactor = (characterHeight / 177) * 0.3;  // 宣告並設定此區域變數或常數
  const region = frame.region;  // 宣告並設定此區域變數或常數
  const sourceWidth = region.rotated ? region.h : region.w;  // 宣告並設定此區域變數或常數
  const sourceHeight = region.rotated ? region.w : region.h;  // 宣告並設定此區域變數或常數
  const attachmentScale = Math.min(  // 宣告並設定此區域變數或常數
    frame.width / sourceWidth,  // 設定後續物件或陣列項目
    frame.height / sourceHeight  // 執行此行的程式處理內容
  );  // 呼叫函式並執行其處理內容
  const drawWidth = sourceWidth * attachmentScale * scaleFactor;  // 宣告並設定此區域變數或常數
  const drawHeight = sourceHeight * attachmentScale * scaleFactor;  // 宣告並設定此區域變數或常數
  const groundY = height * 0.82;  // 宣告並設定此區域變數或常數

  push();  // 暫存或恢復繪圖設定
  translate(edgeEffectX, groundY - drawHeight / 2);  // 移動繪製座標原點
  if (region.rotated) {  // 當條件成立時執行以下內容
    rotate(HALF_PI);  // 旋轉繪製座標系統
    image(  // 繪製指定圖片與來源裁切區域
      flameImage,  // 設定後續物件或陣列項目
      -drawHeight / 2,  // 設定後續物件或陣列項目
      -drawWidth / 2,  // 設定後續物件或陣列項目
      drawHeight,  // 設定後續物件或陣列項目
      drawWidth,  // 設定後續物件或陣列項目
      region.x,  // 設定後續物件或陣列項目
      region.y,  // 設定後續物件或陣列項目
      region.w,  // 設定後續物件或陣列項目
      region.h  // 執行此行的程式處理內容
    );  // 呼叫函式並執行其處理內容
  } else {  // 開始對應的區塊或物件內容
    image(  // 繪製指定圖片與來源裁切區域
      flameImage,  // 設定後續物件或陣列項目
      -drawWidth / 2,  // 設定後續物件或陣列項目
      -drawHeight / 2,  // 設定後續物件或陣列項目
      drawWidth,  // 設定後續物件或陣列項目
      drawHeight,  // 設定後續物件或陣列項目
      region.x,  // 設定後續物件或陣列項目
      region.y,  // 設定後續物件或陣列項目
      region.w,  // 設定後續物件或陣列項目
      region.h  // 執行此行的程式處理內容
    );  // 呼叫函式並執行其處理內容
  }  // 結束對應的區塊或資料內容
  pop();  // 暫存或恢復繪圖設定
}  // 結束對應的區塊或資料內容

function getFlameFrame(elapsed) {  // 定義此功能函式
  let attachmentName = null;  // 宣告並設定此區域變數或常數

  for (const event of flameTimeline) {  // 重複執行迴圈中的內容
    if ((event.time ?? 0) > elapsed) {  // 當條件成立時執行以下內容
      break;  // 結束目前迴圈或區塊
    }  // 結束對應的區塊或資料內容
    attachmentName = event.name;  // 計算並更新變數值
  }  // 結束對應的區塊或資料內容

  if (!attachmentName) {  // 當條件成立時執行以下內容
    return null;  // 回傳計算結果並結束此函式
  }  // 結束對應的區塊或資料內容

  const frameNumber = Number(attachmentName.slice(-5));  // 宣告並設定此區域變數或常數
  const attachment = flameAttachments[attachmentName];  // 宣告並設定此區域變數或常數
  return {  // 回傳計算結果並結束此函式
    width: attachment.width,  // 設定後續物件或陣列項目
    height: attachment.height,  // 設定後續物件或陣列項目
    region: FLAME_ATLAS_REGIONS[frameNumber - 1],  // 設定後續物件或陣列項目
  };  // 執行此行的程式處理內容
}  // 結束對應的區塊或資料內容

function drawControls() {  // 定義此功能函式
  push();  // 暫存或恢復繪圖設定
  noStroke();  // 取消圖形的外框線
  fill(0, 0, 0, 125);  // 設定後續繪製的填色
  rect(20, 20, 220, 48, 10);  // 繪製矩形介面或效果
  fill(255);  // 設定後續繪製的填色
  textSize(14);  // 設定文字字型大小
  textAlign(LEFT, CENTER);  // 設定文字水平與垂直對齊方式
  text("A / D: Move   Shift: 3x", 36, 37);  // 在畫面上繪製文字
  text("Space: Fire", 36, 55);  // 在畫面上繪製文字
  pop();  // 暫存或恢復繪圖設定
}  // 結束對應的區塊或資料內容

function windowResized() {  // 定義此功能函式
  const oldTileWidth = getBackgroundTileWidth();  // 宣告並設定此區域變數或常數
  const worldProgress = (backgroundOffset + playerX) / oldTileWidth;  // 宣告並設定此區域變數或常數
  const screenProgress = playerX / width;  // 宣告並設定此區域變數或常數
  const trackingProgress = trackingX / width;  // 宣告並設定此區域變數或常數
  const effectProgress = edgeEffectX / width;  // 宣告並設定此區域變數或常數
  resizeCanvas(windowWidth, windowHeight);  // 依視窗大小重新調整畫布
  const tileWidth = getBackgroundTileWidth();  // 宣告並設定此區域變數或常數
  const halfCharacterWidth = getCharacterHalfWidth();  // 宣告並設定此區域變數或常數
  const worldX = constrain(  // 宣告並設定此區域變數或常數
    worldProgress * tileWidth,  // 設定後續物件或陣列項目
    halfCharacterWidth,  // 設定後續物件或陣列項目
    tileWidth * 3 - halfCharacterWidth  // 執行此行的程式處理內容
  );  // 呼叫函式並執行其處理內容
  trackingX = width * trackingProgress;  // 計算並更新變數值
  edgeEffectX = width * effectProgress;  // 更新角色移動或邊界狀態
  playerX = width * screenProgress;  // 計算並更新變數值
  backgroundOffset = constrain(worldX - playerX, 0, Math.max(0, tileWidth * 3 - width));  // 計算並更新變數值
  playerX = worldX - backgroundOffset;  // 計算並更新變數值
}  // 結束對應的區塊或資料內容
