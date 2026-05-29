let bgImage;
let endingImage;
let pixelBg;
let pixelBgSize = 220;
let lastPixelBgUpdate = -1000;
let pixelBgUpdateInterval = 420;
let activePlayerColumns = [];
let maxActivePlayers = 3;
let lastLanePressTimes = [-999, -999, -999, -999, -999, -999];
let criticalHitWindow = 0.12;
let notes = [];
let obstacleNotes = [];
let holdNotes = [];
let noteColumns = 6;
let laneKeys = ['s', 'd', 'f', 'j', 'k', 'l'];
let particles = [];
let meraShots = [];
let meterParticles = [];
let maxMeterScore = 700000;
let meterScore = 700000;
let combo = 0;
let meterShakeStart = -1000;
let meterShakeDuration = 260;
let maxLifeSegments = 6;
let lifeSegments = 6;
let lifeBarEffects = [];
let hoimiEffects = [];
let screenShakeStart = -1000;
let screenShakeDuration = 320;
let youtubePlayer;
let gameoverSfxPlayer;
let hoimiSfxPlayer;
let endingMusicPlayer;
let startMusicPlayer;
let youtubeReady = false;
let gameoverSfxReady = false;
let hoimiSfxReady = false;
let endingMusicReady = false;
let endingMusicAllowed = false;
let startMusicReady = false;
let startMusicPlaying = false;
let audioGestureReceived = false;
let startMusicLastAttempt = -1000;
let startMusicRetryInterval = 1200;
let audioFadeTasks = [];
let audioFadeDuration = 900;
let musicStarted = false;
let countdownActive = false;
let countdownStart = -1000;
let countdownDuration = 3000;
let countdownLastCount = null;
let startMenuActive = true;
let startMenuSelected = 0;
let startMenuItems = [
  'ぼうけんをする',
  'せっていをみる',
  'なまえをきめる',
  'ぼうけんをしない'
];
let settingsScreenActive = false;
let nameScreenActive = false;
let playerName = 'ゆうしゃ';
let playerNameDraft = '';
let nameCursorRow = 0;
let nameCursorCol = 0;
let nameInputMode = 'kana';
let nameHeldDirection = null;
let nameHoldStart = 0;
let lastNameHoldMove = 0;
let nameInputElement = null;
let nameCompositionText = '';
let lastNamePointerHandledAt = 0;
let nameGrid = [
  ['あ', 'い', 'う', 'え', 'お', 'は', 'ひ', 'ふ', 'へ', 'ほ', 'が', 'ぎ', 'ぐ', 'げ', 'ご', 'カナ'],
  ['か', 'き', 'く', 'け', 'こ', 'ま', 'み', 'む', 'め', 'も', 'ざ', 'じ', 'ず', 'ぜ', 'ぞ', 'もどる'],
  ['さ', 'し', 'す', 'せ', 'そ', 'ら', 'り', 'る', 'れ', 'ろ', 'だ', 'ぢ', 'づ', 'で', 'ど', 'おわる'],
  ['た', 'ち', 'つ', 'て', 'と', 'や', 'ゆ', 'よ', 'わ', 'ん', 'ば', 'び', 'ぶ', 'べ', 'ぼ'],
  ['な', 'に', 'ぬ', 'ね', 'の', 'よ', 'っ', 'ゃ', 'ゅ', 'ょ', 'ぱ', 'ぴ', 'ぷ', 'ぺ', 'ぽ'],
  ['ぁ', 'ぃ', 'ぅ', 'ぇ', 'ぉ', 'ー', '〜', '・', '…', '。', 'ゔ', '？', '！']
];
let gameOver = false;
let gameOverStart = -1000;
let gameOverMusicFadeDuration = 2200;
let gameOverMusicPaused = false;
let gameOverMessage = 'おきのどくですが　あなたは　しんでしまいました。\nふたたび　ぼうけんのしょを　ひらきますか？';
let gameOverTextDelay = 900;
let gameOverTextSpeed = 95;
let gameOverTypedCount = 0;
let gameOverScore = 0;
let gameOverScoreText = '';
let gameOverSfxRequested = false;
let gameOverSfxLastAttempt = -1000;
let gameOverSfxRetryInterval = 1200;
let ending = false;
let endingStart = -1000;
let endingScoreText = '';
let endingTypedCount = 0;
let endingRankingText = '';
let rankingTypedCount = 0;
let rankingEntries = [];
let rankingStorageKey = 'dqRhythmRankingV2';
let oldRankingStorageKeys = ['dqRhythmRanking'];
let rankingApiPath = '/api/ranking';
let rankingSyncInFlight = false;
let songStartMillis = 0;
let songBpm = 150;
let songOffset = 0.7;
let noteFallDuration = 1.8;
let chartDuration = 150;
let endingDelay = 5;
let chartNotes = [];
let chartObstacleNotes = [];
let chartHoldNotes = [];
let chartNoteSpawnIndex = 0;
let chartObstacleSpawnIndex = 0;
let chartHoldSpawnIndex = 0;
let denseNoteStartTime = 134;
let obstacleStartTime = 45;
let obstacleInterval = 12.0;
let obstacleNoteMinGap = 0.9;
let holdNoteStartTime = 95;
let holdNoteInterval = 34;
let holdNoteDuration = 1.0;
let shortRedNoteChance = 0.008;
let hoimiNoteChance = 0.24;
let hitSounds = [];
let hitSoundIndex = 0;
let hitSoundPath = 'assets/attack.wav';
let criticalSounds = [];
let criticalSoundIndex = 0;
let criticalSoundPath = 'assets/critical-hit.wav';
let magicSounds = [];
let magicSoundIndex = 0;
let magicSoundPath = 'assets/magic.wav';
let bousouMagicSounds = [];
let bousouMagicSoundIndex = 0;
let bousouMagicSoundPath = 'assets/berserk-magic.wav';
let damageSounds = [];
let damageSoundIndex = 0;
let damageSoundPath = 'assets/damage.wav';
let clickSounds = [];
let clickSoundIndex = 0;
let clickSoundPath = 'assets/click.wav';
let countSounds = [];
let countSoundIndex = 0;
let countSoundPath = 'assets/count.wav';
let maxHitParticles = 54;
let maxMeterParticles = 18;
let maxMeraShots = 3;

function onYouTubeIframeAPIReady() {
  youtubePlayer = new YT.Player('youtube-player', {
    width: 220,
    height: 124,
    videoId: 'UrT2OcDyZtM',
    playerVars: {
      controls: 1,
      playsinline: 1
    },
    events: {
      onReady: function () {
        youtubeReady = true;
      }
    }
  });

  gameoverSfxPlayer = new YT.Player('gameover-sfx-player', {
    width: 1,
    height: 1,
    videoId: 'yf1f0mxHmNo',
    playerVars: {
      controls: 0,
      playsinline: 1
    },
    events: {
      onReady: function () {
        gameoverSfxReady = true;
        playGameOverMusic();
      },
      onStateChange: function (event) {
        if (event.data === YT.PlayerState.PLAYING) {
          gameOverSfxRequested = false;
        }
      }
    }
  });

  hoimiSfxPlayer = new YT.Player('hoimi-sfx-player', {
    width: 1,
    height: 1,
    videoId: 'CdNdaVWumPE',
    playerVars: {
      controls: 0,
      playsinline: 1
    },
    events: {
      onReady: function () {
        hoimiSfxReady = true;
      }
    }
  });

  endingMusicPlayer = new YT.Player('ending-music-player', {
    width: 1,
    height: 1,
    videoId: 'JEfoqRV6c3M',
    playerVars: {
      controls: 0,
      playsinline: 1
    },
    events: {
      onReady: function () {
        endingMusicReady = true;
      }
    }
  });

  startMusicPlayer = new YT.Player('start-music-player', {
    width: 1,
    height: 1,
    videoId: 'BxqhlMzSJnE',
    playerVars: {
      controls: 0,
      loop: 1,
      playlist: 'BxqhlMzSJnE',
      playsinline: 1
    },
    events: {
      onReady: function () {
        startMusicReady = true;
        playStartMusic();
      },
      onStateChange: function (event) {
        startMusicPlaying = event.data === YT.PlayerState.PLAYING;
        if (event.data === YT.PlayerState.ENDED && isStartMusicScreenActive()) {
          startMusicPlayer.seekTo(0, true);
          startMusicPlayer.playVideo();
        }
      }
    }
  });
}

function preload() {
  bgImage = loadImage('anniversary.jpg');
  endingImage = loadImage('assets/ending.jpg', function () {}, function () {
    endingImage = null;
  });
}

function setup() {
  pixelDensity(1);
  createCanvas(windowHeight, windowHeight);
  frameRate(36);
  noSmooth();
  createPixelBackground();
  createChart();
  maxMeterScore = max(1, calculatePerfectCriticalMeterScore() - 100000);
  meterScore = maxMeterScore;
  loadRankingEntries();
  setupHitSounds();
  setupCriticalSounds();
  setupMagicSounds();
  setupBousouMagicSounds();
  setupDamageSounds();
  setupClickSounds();
  setupCountSounds();
  setupNameInput();
}

function createPixelBackground() {
  pixelBg = createGraphics(pixelBgSize, pixelBgSize);
  pixelBg.noSmooth();
  updatePixelBackground();
}

function updatePixelBackground() {
  if (!pixelBg) return;

  pixelBg.clear();
  drawVerticalSlideImage(bgImage, 0, 0, pixelBgSize, pixelBgSize, pixelBg, backgroundScrollMillis());
  lastPixelBgUpdate = millis();
}

function backgroundScrollMillis() {
  if (!musicStarted && !gameOver) return 0;

  if (gameOver) {
    return min(gameOverStart - songStartMillis, chartDuration * 1000);
  }

  return min(millis() - songStartMillis, chartDuration * 1000);
}

function setupHitSounds() {
  for (let i = 0; i < 6; i++) {
    let sound = new Audio(hitSoundPath);
    sound.volume = 1;
    hitSounds.push(sound);
  }
}

function setupCriticalSounds() {
  for (let i = 0; i < 4; i++) {
    let sound = new Audio(criticalSoundPath);
    sound.volume = 1;
    criticalSounds.push(sound);
  }
}

function setupMagicSounds() {
  for (let i = 0; i < 6; i++) {
    let sound = new Audio(magicSoundPath);
    sound.volume = 1;
    magicSounds.push(sound);
  }
}

function setupBousouMagicSounds() {
  for (let i = 0; i < 3; i++) {
    let sound = new Audio(bousouMagicSoundPath);
    sound.volume = 1;
    bousouMagicSounds.push(sound);
  }
}

function setupDamageSounds() {
  for (let i = 0; i < 4; i++) {
    let sound = new Audio(damageSoundPath);
    sound.volume = 1;
    damageSounds.push(sound);
  }
}

function setupClickSounds() {
  for (let i = 0; i < 4; i++) {
    let sound = new Audio(clickSoundPath);
    sound.volume = 1;
    clickSounds.push(sound);
  }
}

function setupCountSounds() {
  for (let i = 0; i < 5; i++) {
    let sound = new Audio(countSoundPath);
    sound.preload = 'auto';
    sound.volume = 1;
    sound.load();
    countSounds.push(sound);
  }
}

function setupNameInput() {
  nameInputElement = document.createElement('input');
  nameInputElement.type = 'text';
  nameInputElement.maxLength = 4;
  nameInputElement.value = playerName;
  nameInputElement.style.position = 'fixed';
  nameInputElement.style.display = 'none';
  nameInputElement.style.zIndex = '10';
  nameInputElement.style.pointerEvents = 'none';
  nameInputElement.style.background = '#000';
  nameInputElement.style.color = '#fff';
  nameInputElement.style.border = '2px solid #fff';
  nameInputElement.style.borderRadius = '0';
  nameInputElement.style.outline = 'none';
  nameInputElement.style.textAlign = 'center';
  nameInputElement.style.fontFamily = 'monospace';
  nameInputElement.style.fontWeight = '700';
  nameInputElement.autocomplete = 'off';
  nameInputElement.addEventListener('keydown', function (event) {
    if (handleNameControlKey(event.key)) {
      event.preventDefault();
      event.stopPropagation();
    } else if (event.key === 'Enter') {
      if (event.isComposing) return;
      event.preventDefault();
      event.stopPropagation();
      selectNameGridItem();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      closeNameScreen();
    }
  });
  nameInputElement.addEventListener('keyup', function (event) {
    stopNameCursorHold(event.key);
  });
  nameInputElement.addEventListener('input', function () {
    playerNameDraft = filterPlayerNameInput(nameInputElement.value);
    nameInputElement.value = playerNameDraft;
    nameCompositionText = '';
  });
  nameInputElement.addEventListener('compositionupdate', function (event) {
    nameCompositionText = filterPlayerNameInput(event.data);
  });
  nameInputElement.addEventListener('compositionend', function () {
    playerNameDraft = filterPlayerNameInput(nameInputElement.value);
    nameInputElement.value = playerNameDraft;
    nameCompositionText = '';
  });
  document.addEventListener('compositionupdate', function (event) {
    if (!nameScreenActive) return;
    nameCompositionText = filterPlayerNameInput(event.data || '');
  });
  document.addEventListener('compositionend', function (event) {
    if (!nameScreenActive) return;
    let committedText = filterPlayerNameInput(event.data || '');
    if (committedText && playerNameDraft.length < 4) {
      playerNameDraft = filterPlayerNameInput(playerNameDraft + committedText);
      syncNameInputValue();
    } else {
      syncNameDraftFromInput();
    }
    nameCompositionText = '';
  });
  document.addEventListener('mousedown', function (event) {
    if (!nameScreenActive) return;

    let canvas = document.querySelector('canvas');
    if (!canvas) return;

    let rect = canvas.getBoundingClientRect();
    let canvasX = (event.clientX - rect.left) * (width / rect.width);
    let canvasY = (event.clientY - rect.top) * (height / rect.height);

    if (handleNameScreenClickAt(canvasX, canvasY)) {
      lastNamePointerHandledAt = Date.now();
      event.preventDefault();
    }
  });
  document.body.appendChild(nameInputElement);
  positionNameInput();
}

function keyPressed() {
  noteAudioGesture();

  if (nameScreenActive) {
    if (keyCode === LEFT_ARROW) {
      startNameCursorHold(-1, 0, 'ArrowLeft');
    } else if (keyCode === RIGHT_ARROW) {
      startNameCursorHold(1, 0, 'ArrowRight');
    } else if (keyCode === UP_ARROW) {
      startNameCursorHold(0, -1, 'ArrowUp');
    } else if (keyCode === DOWN_ARROW) {
      startNameCursorHold(0, 1, 'ArrowDown');
    } else if (keyCode === ENTER || key === ' ') {
      selectNameGridItem();
    } else if (keyCode === BACKSPACE || keyCode === DELETE) {
      deleteNameCharacter();
    } else if (keyCode === ESCAPE) {
      closeNameScreen();
    } else if (isAllowedNameCharacter(key) && playerNameDraft.length < 4) {
      playerNameDraft += key;
      syncNameInputValue();
      playClickSound();
    }
    return;
  }

  if (settingsScreenActive) {
    if (keyCode === ENTER || keyCode === ESCAPE || key === ' ') {
      playClickSound();
      settingsScreenActive = false;
      startMenuActive = true;
    }
    return;
  }

  if (ending && isEndingMessageComplete() && keyCode === ENTER) {
    playClickSound();
    returnToStartMenu();
    return;
  }

  if (gameOver && isGameOverMessageComplete() && keyCode === ENTER) {
    playClickSound();
    returnToStartMenu();
    return;
  }

  if (startMenuActive) {
    if (keyCode === UP_ARROW) {
      playStartMusic();
      startMenuSelected = (startMenuSelected - 1 + startMenuItems.length) % startMenuItems.length;
      playClickSound();
      return;
    }
    if (keyCode === DOWN_ARROW) {
      playStartMusic();
      startMenuSelected = (startMenuSelected + 1) % startMenuItems.length;
      playClickSound();
      return;
    }
    if (keyCode === ENTER || key === ' ') {
      startFromMenu();
      return;
    }
    return;
  }

  if (gameOver || ending) return;

  let keyIndex = laneKeys.indexOf(key.toLowerCase());
  if (keyIndex >= 0) {
    startMusic();
    lastLanePressTimes[keyIndex] = currentSongTime();
    if (!activePlayerColumns.includes(keyIndex)) {
      activePlayerColumns.push(keyIndex);
      if (activePlayerColumns.length > maxActivePlayers) {
        activePlayerColumns.shift();
      }
    }
  }
}

function mousePressed() {
  noteAudioGesture();

  if (nameScreenActive) {
    handleNameScreenClick();
    return;
  }

  if (settingsScreenActive) {
    playClickSound();
    settingsScreenActive = false;
    startMenuActive = true;
    return;
  }

  if (startMenuActive) {
    playStartMusic();
    let menu = getStartMenuRect();
    if (mouseX >= menu.x && mouseX <= menu.x + menu.w && mouseY >= menu.y && mouseY <= menu.y + menu.h) {
      let itemIndex = floor((mouseY - (menu.y + menu.padY)) / menu.itemH);
      if (itemIndex >= 0 && itemIndex < startMenuItems.length) {
        startMenuSelected = itemIndex;
        startFromMenu();
      }
    }
    return;
  }

  if (ending && isEndingMessageComplete()) {
    playClickSound();
    returnToStartMenu();
    return;
  }

  if (!gameOver || !isGameOverMessageComplete()) return;

  let button = getGameOverButtonRect();
  if (mouseX >= button.x && mouseX <= button.x + button.w && mouseY >= button.y && mouseY <= button.y + button.h) {
    playClickSound();
    returnToStartMenu();
  }
}

function noteAudioGesture() {
  audioGestureReceived = true;
  playStartMusic();
  playGameOverMusic();
}

function keyReleased() {
  if (nameScreenActive) {
    stopNameCursorHold(key);
  }

  let keyIndex = laneKeys.indexOf(key.toLowerCase());
  if (keyIndex >= 0) {
    activePlayerColumns = activePlayerColumns.filter(function (column) {
      return column !== keyIndex;
    });
  }
}

function startMusic() {
  if (!youtubeReady || musicStarted) return;

  restartGame();
}

function startCountdown() {
  if (!youtubeReady) return;

  stopStartMusic();
  startMenuActive = false;
  countdownActive = true;
  countdownStart = millis();
  countdownLastCount = null;
  playCountSoundWhenCountChanges(3);
}

function startFromMenu() {
  playClickSound();
  if (startMenuSelected === 1) {
    startMenuActive = false;
    settingsScreenActive = true;
    return;
  }
  if (startMenuSelected === 2) {
    openNameScreen();
    return;
  }
  stopStartMusic();
  if (startMenuSelected === startMenuItems.length - 1) {
    closeGamePage();
    return;
  }
  if (!youtubeReady) return;

  startCountdown();
}

function closeGamePage() {
  window.close();
  background(0);
  noStroke();
  fill(255);
  textFont('monospace');
  textStyle(BOLD);
  textSize(width * 0.028);
  textAlign(CENTER, CENTER);
  text('ページを閉じられませんでした', width / 2, height / 2);
}

function openNameScreen() {
  startMenuActive = false;
  settingsScreenActive = false;
  nameScreenActive = true;
  playerNameDraft = playerName === 'ゆうしゃ' ? '' : playerName;
  nameCursorRow = 0;
  nameCursorCol = 0;
  nameInputMode = 'hira';
  nameHeldDirection = null;
  showNameInput();
  playStartMusic();
}

function closeNameScreen() {
  nameScreenActive = false;
  startMenuActive = true;
  nameHeldDirection = null;
  hideNameInput();
}

function savePlayerName() {
  playerName = playerNameDraft.trim() || 'ゆうしゃ';
  closeNameScreen();
  playClickSound();
}

function hideNameInput() {
  if (nameInputElement) {
    nameInputElement.style.display = 'none';
  }
  nameCompositionText = '';
}

function showNameInput() {
  if (!nameInputElement) return;

  syncNameInputValue();
  positionNameInput();
  nameInputElement.style.display = 'block';
  nameInputElement.style.opacity = '0.01';
  nameInputElement.focus();
}

function syncNameInputValue() {
  if (nameInputElement) {
    nameInputElement.value = playerNameDraft;
  }
}

function syncNameDraftFromInput() {
  if (!nameInputElement || nameInputElement.style.display === 'none') return;
  if (nameCompositionText) return;

  let filteredValue = filterPlayerNameInput(nameInputElement.value);
  if (filteredValue !== nameInputElement.value) {
    nameInputElement.value = filteredValue;
  }
  playerNameDraft = filteredValue;
}

function keepNameInputFocused() {
  if (!nameScreenActive || !nameInputElement) return;

  if (document.activeElement !== nameInputElement) {
    nameInputElement.focus();
  }
}

function filterPlayerNameInput(value) {
  return Array.from(value)
    .filter(function (character) {
      return isAllowedNameCharacter(character);
    })
    .slice(0, 4)
    .join('');
}

function isAllowedNameCharacter(character) {
  return /^[ぁ-んァ-ンー]$/u.test(character);
}

function positionNameInput() {
  if (!nameInputElement) return;

  let inputW = width * 0.24;
  let inputH = width * 0.055;
  let canvasLeft = (windowWidth - width) / 2;
  let canvasTop = (windowHeight - height) / 2;
  nameInputElement.style.left = canvasLeft + width * 0.38 + 'px';
  nameInputElement.style.top = canvasTop + height * 0.065 + 'px';
  nameInputElement.style.width = inputW + 'px';
  nameInputElement.style.height = inputH + 'px';
  nameInputElement.style.fontSize = width * 0.026 + 'px';
}

function getNamePreviewText() {
  syncNameDraftFromInput();
  let preview = playerNameDraft;
  if (nameCompositionText && preview.length < 4) {
    preview += nameCompositionText.slice(0, 4 - preview.length);
  }
  return preview;
}

function moveNameCursor(dx, dy) {
  nameCursorRow = (nameCursorRow + dy + nameGrid.length) % nameGrid.length;
  let rowLength = nameGrid[nameCursorRow].length;
  nameCursorCol = constrain(nameCursorCol + dx, 0, rowLength - 1);
  if (nameCursorCol >= rowLength) {
    nameCursorCol = rowLength - 1;
  }
  playClickSound();
}

function handleNameControlKey(keyName) {
  if (keyName === 'ArrowLeft') {
    startNameCursorHold(-1, 0, keyName);
    return true;
  }
  if (keyName === 'ArrowRight') {
    startNameCursorHold(1, 0, keyName);
    return true;
  }
  if (keyName === 'ArrowUp') {
    startNameCursorHold(0, -1, keyName);
    return true;
  }
  if (keyName === 'ArrowDown') {
    startNameCursorHold(0, 1, keyName);
    return true;
  }
  if (keyName === 'Backspace' || keyName === 'Delete') {
    deleteNameCharacter();
    return true;
  }
  if (keyName === ' ') {
    selectNameGridItem();
    return true;
  }

  return false;
}

function startNameCursorHold(dx, dy, keyName) {
  if (nameHeldDirection && nameHeldDirection.key === keyName) return;

  nameHeldDirection = {
    dx: dx,
    dy: dy,
    key: keyName
  };
  nameHoldStart = millis();
  lastNameHoldMove = millis();
  moveNameCursor(dx, dy);
}

function stopNameCursorHold(keyName) {
  if (!nameHeldDirection || nameHeldDirection.key !== keyName) return;

  nameHeldDirection = null;
}

function updateNameCursorHold() {
  if (!nameScreenActive || !nameHeldDirection) return;

  let now = millis();
  let firstDelay = 280;
  let repeatDelay = 95;
  if (now - nameHoldStart > firstDelay && now - lastNameHoldMove > repeatDelay) {
    moveNameCursor(nameHeldDirection.dx, nameHeldDirection.dy);
    lastNameHoldMove = now;
  }
}

function getCurrentNameGrid() {
  return nameGrid.map(function (row) {
    return row.map(function (item) {
      if (item === 'カナ') {
        return nameInputMode === 'kana' ? 'かな' : 'カナ';
      }
      if (item === 'もどる' || item === 'おわる') {
        return item;
      }
      return nameInputMode === 'kana' ? toKatakana(item) : item;
    });
  });
}

function toKatakana(value) {
  return Array.from(value).map(function (character) {
    return character.replace(/[ぁ-ゖ]/, function (match) {
      return String.fromCharCode(match.charCodeAt(0) + 0x60);
    });
  }).join('');
}

function selectNameGridItem() {
  let item = getCurrentNameGrid()[nameCursorRow][nameCursorCol];
  if (item === 'もどる') {
    deleteNameCharacter();
    return;
  }
  if (item === 'おわる') {
    savePlayerName();
    return;
  }
  if (item === 'カナ' || item === 'かな') {
    nameInputMode = item === 'カナ' ? 'kana' : 'hira';
    playClickSound();
    return;
  }
  if (playerNameDraft.length < 4) {
    playerNameDraft += item;
    nameCompositionText = '';
    syncNameInputValue();
  }
  playClickSound();
}

function deleteNameCharacter() {
  playerNameDraft = playerNameDraft.slice(0, -1);
  syncNameInputValue();
  playClickSound();
}

function handleNameScreenClick() {
  if (Date.now() - lastNamePointerHandledAt < 80) return;

  handleNameScreenClickAt(mouseX, mouseY);
}

function handleNameScreenClickAt(pointerX, pointerY) {
  let layout = getNameGridLayout();

  if (pointerX >= layout.doneX && pointerX <= layout.doneX + layout.doneW && pointerY >= layout.doneY && pointerY <= layout.doneY + layout.doneH) {
    savePlayerName();
    return true;
  }

  if (pointerX < layout.x || pointerX > layout.x + layout.w || pointerY < layout.y || pointerY > layout.y + layout.h) return false;

  let currentGrid = getCurrentNameGrid();
  let col = floor((pointerX - layout.x) / layout.cellW);
  let row = floor((pointerY - layout.y) / layout.cellH);
  if (row >= 0 && row < currentGrid.length && col >= 0 && col < currentGrid[row].length) {
    nameCursorRow = row;
    nameCursorCol = col;
    selectNameGridItem();
    return true;
  }

  return false;
}

function returnToStartMenu() {
  resetGameStateForMenu();
  startMenuActive = true;
  settingsScreenActive = false;
  nameScreenActive = false;
  startMenuSelected = 0;
  playStartMusic();
}

function resetGameStateForMenu() {
  if (youtubeReady && youtubePlayer) {
    youtubePlayer.pauseVideo();
    youtubePlayer.setVolume(100);
    youtubePlayer.seekTo(0, true);
  }
  if (gameoverSfxReady && gameoverSfxPlayer) {
    gameoverSfxPlayer.pauseVideo();
    gameoverSfxPlayer.seekTo(0, true);
  }
  if (hoimiSfxReady && hoimiSfxPlayer) {
    hoimiSfxPlayer.pauseVideo();
    hoimiSfxPlayer.seekTo(0, true);
  }
  if (endingMusicReady && endingMusicPlayer) {
    stopEndingMusic();
  }
  stopStartMusic();

  musicStarted = false;
  countdownActive = false;
  countdownStart = -1000;
  countdownLastCount = null;
  settingsScreenActive = false;
  nameScreenActive = false;
  hideNameInput();
  notes = [];
  obstacleNotes = [];
  holdNotes = [];
  activePlayerColumns = [];
  lastLanePressTimes = [-999, -999, -999, -999, -999, -999];
  particles = [];
  meraShots = [];
  meterParticles = [];
  meterScore = maxMeterScore;
  combo = 0;
  lifeSegments = maxLifeSegments;
  hoimiEffects = [];
  lifeBarEffects = [];
  gameOver = false;
  gameOverStart = -1000;
  gameOverMusicPaused = false;
  gameOverTypedCount = 0;
  gameOverScore = 0;
  gameOverScoreText = '';
  gameOverSfxRequested = false;
  ending = false;
  endingMusicAllowed = false;
  endingStart = -1000;
  endingScoreText = '';
  endingTypedCount = 0;
  endingRankingText = '';
  rankingTypedCount = 0;
  screenShakeStart = -1000;
  meterShakeStart = -1000;
  songStartMillis = 0;
  resetChartSpawnIndexes();

  for (let chartNote of chartNotes) {
    chartNote.spawned = false;
    chartNote.hit = false;
  }
  for (let obstacleNote of chartObstacleNotes) {
    obstacleNote.spawned = false;
    obstacleNote.hit = false;
  }
  for (let holdNote of chartHoldNotes) {
    holdNote.spawned = false;
    holdNote.started = false;
    holdNote.failed = false;
    holdNote.completed = false;
    holdNote.lastTickTime = 0;
  }
}

function playStartMusic() {
  if (!isStartMusicScreenActive() || !startMusicReady || !startMusicPlayer || startMusicPlaying) return;
  if (!audioGestureReceived) return;
  if (millis() - startMusicLastAttempt < startMusicRetryInterval) return;
  if (endingMusicReady && endingMusicPlayer && isAudioFading(endingMusicPlayer)) return;

  startMusicLastAttempt = millis();
  stopEndingMusic();
  startMusicPlayer.seekTo(0, true);
  startMusicPlayer.unMute();
  startMusicPlayer.setVolume(70);
  startMusicPlayer.playVideo();
}

function isStartMusicScreenActive() {
  return startMenuActive || settingsScreenActive || nameScreenActive;
}

function stopStartMusic() {
  if (!startMusicReady || !startMusicPlayer) return;

  fadeOutYoutubePlayer(startMusicPlayer, 70, audioFadeDuration, function () {
    startMusicPlayer.pauseVideo();
    startMusicPlayer.seekTo(0, true);
    startMusicPlayer.setVolume(70);
  });
  startMusicPlaying = false;
  startMusicLastAttempt = -1000;
}

function restartGame() {
  if (!youtubeReady) return;

  fadeOutPreviousMusicBeforeGame();
  youtubePlayer.setVolume(100);
  youtubePlayer.seekTo(0, true);
  youtubePlayer.playVideo();
  musicStarted = true;
  countdownActive = false;
  countdownStart = -1000;
  countdownLastCount = null;
  songStartMillis = millis();
  notes = [];
  obstacleNotes = [];
  holdNotes = [];
  activePlayerColumns = [];
  lastLanePressTimes = [-999, -999, -999, -999, -999, -999];
  particles = [];
  meraShots = [];
  meterParticles = [];
  meterScore = maxMeterScore;
  combo = 0;
  lifeSegments = maxLifeSegments;
  hoimiEffects = [];
  gameOver = false;
  gameOverStart = -1000;
  gameOverMusicPaused = false;
  gameOverTypedCount = 0;
  gameOverScore = 0;
  gameOverScoreText = '';
  gameOverSfxRequested = false;
  ending = false;
  endingMusicAllowed = false;
  endingStart = -1000;
  endingScoreText = '';
  endingTypedCount = 0;
  endingRankingText = '';
  rankingTypedCount = 0;
  lifeBarEffects = [];
  screenShakeStart = -1000;
  meterShakeStart = -1000;
  resetChartSpawnIndexes();

  for (let chartNote of chartNotes) {
    chartNote.spawned = false;
    chartNote.hit = false;
  }
  for (let obstacleNote of chartObstacleNotes) {
    obstacleNote.spawned = false;
    obstacleNote.hit = false;
  }
  for (let holdNote of chartHoldNotes) {
    holdNote.spawned = false;
    holdNote.started = false;
    holdNote.failed = false;
    holdNote.completed = false;
    holdNote.lastTickTime = 0;
  }
}

function currentSongTime() {
  if (!musicStarted) {
    return 0;
  }

  return (millis() - songStartMillis) / 1000;
}

function createChart() {
  chartNotes = [];
  chartObstacleNotes = [];
  chartHoldNotes = [];
  let beatLength = 60 / songBpm;
  let halfBeat = beatLength / 2;
  let phraseLength = 32;
  let phrasePatterns = [
    [2, null, 2, 3, 4, null, 3, null, 2, 1, null, 2, 4, null, 3, null, 2, null, 3, 4, 5, null, 4, null, 3, 2, null, 1, 2, null, null, null],
    [3, null, 4, null, 5, 4, 3, null, 2, null, 3, null, 4, 2, null, null, 1, null, 2, 3, 1, null, 0, null, 2, null, 4, 5, 4, null, null, null],
    [5, null, 5, 4, 3, null, 2, null, 3, 1, null, 0, 1, null, 2, null, 4, null, 3, 2, 1, null, 3, null, 5, 4, null, 2, 1, null, null, null],
    [1, null, 2, 3, 5, null, 4, null, 3, 2, null, 0, 1, null, null, null, 0, null, 1, 3, 4, null, 5, null, 3, 2, null, 1, 0, null, null, null],
    [0, null, 2, null, 4, 5, 3, null, 4, null, 2, 1, 2, null, 3, null, 5, null, 4, 2, 0, null, 1, null, 3, 4, null, 2, 1, null, null, null],
    [4, null, 5, 3, 1, null, 2, null, 4, 5, null, 3, 2, null, 0, null, 1, null, 3, 4, 2, null, 1, null, 0, 2, null, 4, 5, null, null, null]
  ];

  for (let slot = 0; songOffset + slot * halfBeat < chartDuration; slot++) {
    let time = songOffset + slot * halfBeat;
    let stepInterval = getChartStepInterval(time);
    if (slot % stepInterval !== 0) {
      continue;
    }

    let phraseIndex = floor(slot / phraseLength) % phrasePatterns.length;
    let step = slot % phraseLength;
    let column = phrasePatterns[phraseIndex][step];

    if (column !== null) {
      addChartNote(time, column);
    }

    if (time > 80 && stepInterval <= 3 && step % 32 === 6) {
      let pickupColumn = getNearbyPhraseColumn(column, phrasePatterns[phraseIndex], step, phraseIndex);
      addChartNote(time + halfBeat * 0.5, pickupColumn);
    }

    if (time >= denseNoteStartTime && column !== null && stepInterval <= 2 && step % 16 === 2) {
      addChartNote(time + halfBeat * 0.5, constrain(column + (slot % 8 === 2 ? 1 : -1), 0, noteColumns - 1));
    }
  }

  addScoreInspiredNotationLayer(beatLength, halfBeat);

  chartNotes.sort(function (a, b) {
    return a.time - b.time;
  });

  createObstacleChart();
  createHoldChart();
  chartObstacleNotes.sort(function (a, b) {
    return a.time - b.time;
  });
  chartHoldNotes.sort(function (a, b) {
    return a.startTime - b.startTime;
  });
  resetChartSpawnIndexes();
}

function resetChartSpawnIndexes() {
  chartNoteSpawnIndex = 0;
  chartObstacleSpawnIndex = 0;
  chartHoldSpawnIndex = 0;
}

function getChartStepInterval(time) {
  if (time < 40) return 4;
  if (time < 115) return 3;
  if (time < 125) return 2;
  if (time < 145) return 2;
  return 3;
}

function addScoreInspiredNotationLayer(beatLength, halfBeat) {
  addBrassAnswerHits(7.0, beatLength * 2.8, [1, 3]);
  addScaleRun(22.0, beatLength * 1.8, [5, 4, 3]);

  addScaleRun(43.0, beatLength * 1.7, [1, 2, 3, 4]);
  addBrassAnswerHits(52.0, beatLength * 2.8, [5, 3]);

  addRepeatingStringOstinato(66.0, 74.0, beatLength * 2.4, [0, 2]);
  addScaleRun(76.0, beatLength * 1.6, [0, 1, 2, 3]);

  addScaleRun(100.0, beatLength * 1.65, [2, 3, 4]);
  addBrassAnswerHits(118.0, beatLength * 2.6, [1, 4]);

  addRepeatingStringOstinato(132.0, 140.0, beatLength * 2.8, [0, 3]);
  addScaleRun(148.0, beatLength * 1.8, [5, 4, 3]);
}

function addRepeatingStringOstinato(startTime, endTime, interval, pattern) {
  let index = 0;

  for (let time = startTime; time < endTime; time += interval) {
    addChartNote(time, pattern[index % pattern.length]);
    index++;
  }
}

function addBassPulse(startTime, endTime, beatLength, pattern) {
  let index = 0;

  for (let time = startTime; time < endTime; time += beatLength) {
    addChartNote(time, pattern[index % pattern.length]);
    index++;
  }
}

function addBrassAnswerHits(startTime, beatLength, pattern) {
  for (let i = 0; i < pattern.length; i++) {
    addChartNote(startTime + i * beatLength * 1.35, pattern[i]);
  }
}

function addScaleRun(startTime, interval, pattern) {
  for (let i = 0; i < pattern.length; i++) {
    addChartNote(startTime + i * interval, pattern[i]);
  }
}

function getNearbyPhraseColumn(currentColumn, phrase, step, phraseIndex) {
  if (currentColumn !== null) {
    return currentColumn;
  }

  for (let offset = 1; offset < 6; offset++) {
    let nextColumn = phrase[(step + offset) % phrase.length];
    if (nextColumn !== null) {
      return constrain(nextColumn + (phraseIndex % 2 === 0 ? -1 : 1), 0, noteColumns - 1);
    }
  }

  return phraseIndex % noteColumns;
}

function getMelodyColumn(time, beat) {
  let phraseIndex = floor(time / 16) % 6;
  let phraseStep = beat % 16;
  let phrases = [
    [2, 3, 4, 3, 2, 1, 2, 4, 5, 4, 3, 2, 0, 1, 2, 3],
    [3, 4, 5, 4, 2, 3, 4, 2, 1, 2, 3, 1, 0, 2, 4, 5],
    [5, 4, 3, 2, 3, 1, 0, 1, 2, 4, 3, 2, 1, 3, 5, 4],
    [1, 2, 3, 5, 4, 3, 2, 0, 1, 3, 4, 5, 3, 2, 1, 0],
    [0, 2, 4, 5, 3, 4, 2, 1, 2, 3, 5, 4, 2, 0, 1, 3],
    [4, 5, 3, 1, 2, 4, 5, 3, 2, 0, 1, 3, 4, 2, 1, 0]
  ];

  let column = phrases[phraseIndex][phraseStep];

  if (time >= denseNoteStartTime && beat % 12 === 0) {
    column = 5 - column;
  }

  return constrain(column, 0, noteColumns - 1);
}

function getPassingColumn(fromColumn, toColumn, beat) {
  if (fromColumn === toColumn) {
    return constrain(fromColumn + (beat % 4 === 0 ? 1 : -1), 0, noteColumns - 1);
  }

  return round((fromColumn + toColumn) / 2);
}

function createHoldChart() {
  let pattern = [1, 4, 2, 5, 0, 3, 4, 1];
  let index = 0;

  for (let time = holdNoteStartTime; time + holdNoteDuration < chartDuration; time += getHoldNoteInterval(time)) {
    if (shouldSkipLateHold(time, index)) {
      index++;
      continue;
    }

    chartHoldNotes.push({
      startTime: time,
      endTime: time + holdNoteDuration,
      column: pattern[index % pattern.length],
      spawned: false,
      started: false,
      failed: false,
      completed: false,
      lastTickTime: 0
    });
    index++;
  }
}

function getHoldNoteInterval(time) {
  if (time < 130) return holdNoteInterval;
  return holdNoteInterval * 1.55;
}

function createObstacleChart() {
  let pattern = [5, 1, 4, 0, 3, 2, 5, 0, 2, 4, 1, 3];
  let index = 0;

  for (let time = obstacleStartTime; time < chartDuration; time += getObstacleInterval(time)) {
    if (shouldSkipLateObstacle(time, index)) {
      index++;
      continue;
    }

    let obstacleTime = findSeparatedObstacleTime(time);

    chartObstacleNotes.push({
      time: obstacleTime,
      column: pattern[index % pattern.length],
      spawned: false,
      hit: false
    });
    index++;
  }
}

function getObstacleInterval(time) {
  if (time < 90) return 24;
  if (time < 125) return 18;
  if (time < 145) return obstacleInterval;
  return obstacleInterval * 1.75;
}

function shouldSkipLateObstacle(time, index) {
  return time >= 145 && index % 2 === 1;
}

function shouldSkipLateHold(time, index) {
  return time >= 135 && index % 2 === 1;
}

function getLateNoteChanceScale(time) {
  if (time < 145) return 1;
  return 0.35;
}

function getLateHoimiBoost(time) {
  if (time < 145) return 0;
  return 0.08;
}

function findSeparatedObstacleTime(baseTime) {
  let candidate = baseTime;

  for (let attempt = 0; attempt < 4; attempt++) {
    if (!hasNearbyChartNote(candidate)) {
      return candidate;
    }
    candidate += obstacleNoteMinGap;
  }

  return candidate;
}

function hasNearbyChartNote(time) {
  for (let note of chartNotes) {
    if (abs(note.time - time) < obstacleNoteMinGap) {
      return true;
    }
  }

  return false;
}

function addChartNote(time, column) {
  if (time < 0 || time >= chartDuration) return;

  column = constrain(column, 0, noteColumns - 1);
  let simultaneousCount = 0;

  for (let note of chartNotes) {
    if (abs(note.time - time) < 0.06) {
      simultaneousCount++;
    }
    if (abs(note.time - time) < 0.04 && note.column === column) {
      return;
    }
  }
  if (simultaneousCount >= 1) return;

  let noteType = 'normal';

  if (random() < getHoimiChance(time)) {
    noteType = 'hoimi';
  } else if (time >= holdNoteStartTime && random() < getShortRedChance(time) * getLateNoteChanceScale(time)) {
    noteType = 'red';
  }

  chartNotes.push({
    time: time,
    column: column,
    type: noteType,
    spawned: false,
    hit: false
  });
}

function calculatePerfectCriticalMeterScore() {
  let total = 0;

  for (let i = 0; i < chartNotes.length; i++) {
    total += calculateAcquisitionDamage(i + 1, chartNotes[i].type, true);
  }
  for (let holdNote of chartHoldNotes) {
    total += calculatePerfectHoldDamage(holdNote);
  }

  return max(1, total);
}

function calculatePerfectHoldDamage(holdNote) {
  let duration = holdNote.endTime - holdNote.startTime;
  let tickCount = floor(duration / 0.24);

  return tickCount * 100 + 1000;
}

function calculateAcquisitionDamage(comboValue, noteType, critical) {
  let damage = 1000;

  if (critical) {
    damage += 2000;
  }
  if (noteType === 'red') {
    damage += 5000;
  }
  if (comboValue > 1) {
    damage += 100;
  }
  if (comboValue % 5 === 0) {
    damage += 1000;
  }
  if (comboValue % 10 === 0) {
    damage += 2000;
  }
  if (comboValue % 20 === 0) {
    damage += 3000;
  }
  if (comboValue >= 30 && comboValue % 10 === 0) {
    damage += 5000;
  }

  return damage;
}

function getHoimiChance(time) {
  if (time < 50) return 0.3;
  if (time < 100) return 0.25;
  return hoimiNoteChance + getLateHoimiBoost(time);
}

function getShortRedChance(time) {
  if (time < 90) return 0;
  if (time < 125) return 0;
  return shortRedNoteChance;
}

function draw() {
  updateAudioFades();
  checkEnding();
  updateGameOverMusicFade();
  playGameOverMusic();
  trimEffectPools();

  let shakeAge = millis() - screenShakeStart;
  let shakePower = 0;

  if (shakeAge < screenShakeDuration) {
    shakePower = (1 - shakeAge / screenShakeDuration) * width * 0.012;
  }

  push();
  translate(random(-shakePower, shakePower), random(-shakePower, shakePower));

  drawPixelBackground();

  noStroke();
  fill(0, 60);
  rect(0, 0, width, height);

  let barHeight = width / 10;
  let barY = height - barHeight - width / 30;
  let lifeBarH = width * 0.024;
  let lifeBarGap = width * 0.018;
  let lifeBarY = barY - lifeBarGap - lifeBarH;

  colorMode(HSB, 360, 100, 100, 255);
  stroke((millis() * 0.08) % 360, 100, 100, 255);
  strokeWeight(4);
  fill(0, 0, 0, 170);
  rect(0, barY, width, barHeight);
  colorMode(RGB, 255);
  drawLifeBar(barY, lifeBarY, lifeBarH);
  drawPlayerName(lifeBarY, lifeBarH);

  let lineY = barY + barHeight / 2;
  let dotSize = barHeight * 0.18;
  let lineStart = width * 0.12;
  let lineEnd = width * 0.88;
  let columnWidth = (lineEnd - lineStart) / (noteColumns - 1);
  drawColumnGuides(lineStart, lineEnd, columnWidth, barY);

  stroke(150);
  strokeWeight(3);
  line(lineStart, lineY, lineEnd, lineY);
  drawLineDots(lineStart, columnWidth, lineY, dotSize);
  drawMeter();
  drawMeterParticles();

  spawnNotes();
  drawNotes(lineStart, columnWidth, lineY, barHeight);
  spawnHoldNotes();
  drawHoldNotes(lineStart, columnWidth, lineY, barHeight);
  spawnObstacleNotes();
  drawObstacleNotes(lineStart, columnWidth, lineY, barHeight);
  drawMeraShots();
  drawParticles();

  for (let column of activePlayerColumns) {
    let playerX = lineStart + columnWidth * column;
    fill(255, 0, 0);
    circle(playerX, lineY, barHeight * 0.32);
  }

  drawMusicStatus();
  drawComboCounter();
  drawDangerOverlay();

  pop();
  drawStartScreen();
  drawSettingsScreen();
  drawNameScreen();
  drawCountdownScreen();
  drawGameOverOverlay();
  drawEndingOverlay();
}

function trimEffectPools() {
  if (particles.length > maxHitParticles) {
    particles.splice(0, particles.length - maxHitParticles);
  }
  if (meterParticles.length > maxMeterParticles) {
    meterParticles.splice(0, meterParticles.length - maxMeterParticles);
  }
  if (meraShots.length > maxMeraShots) {
    meraShots.splice(0, meraShots.length - maxMeraShots);
  }
}

function getStartMenuRect() {
  let itemH = width * 0.032;
  let padX = width * 0.025;
  let padY = width * 0.024;
  let menuW = width * 0.36;
  let menuH = padY * 2 + itemH * startMenuItems.length;

  return {
    x: width * 0.18,
    y: height * 0.2,
    w: menuW,
    h: menuH,
    itemH: itemH,
    padX: padX,
    padY: padY
  };
}

function drawStartScreen() {
  if (!startMenuActive) return;

  playStartMusic();
  background(0);

  let menu = getStartMenuRect();
  stroke(255);
  strokeWeight(2);
  fill(0);
  rect(menu.x, menu.y, menu.w, menu.h, 2);

  noStroke();
  fill(255);
  textFont('monospace');
  textStyle(BOLD);
  textSize(width * 0.022);
  textAlign(LEFT, CENTER);

  for (let i = 0; i < startMenuItems.length; i++) {
    let textY = menu.y + menu.padY + menu.itemH * i + menu.itemH / 2;
    let arrowVisible = 80 + 175 * abs(sin(millis() * 0.008));
    let arrow = i === startMenuSelected ? '▶' : '　';
    if (i === startMenuSelected) {
      fill(255, arrowVisible);
      text(arrow, menu.x + menu.padX, textY);
      fill(255);
      text(startMenuItems[i], menu.x + menu.padX + textWidth('▶'), textY);
      continue;
    }
    text(arrow + startMenuItems[i], menu.x + menu.padX, textY);
  }

  drawBestScorePanel(menu);
}

function drawBestScorePanel(menu) {
  let bestEntry = rankingEntries[0];
  let boxW = width * 0.42;
  let boxH = width * 0.095;
  let boxX = menu.x;
  let boxY = menu.y + menu.h + width * 0.04;

  stroke(255);
  strokeWeight(2);
  fill(0);
  rect(boxX, boxY, boxW, boxH, 2);

  fill(255);
  noStroke();
  textFont('monospace');
  textStyle(BOLD);
  textAlign(LEFT, TOP);
  textSize(width * 0.019);
  text('さいこうスコア', boxX + width * 0.02, boxY + width * 0.016);

  textSize(width * 0.022);
  if (bestEntry) {
    text(bestEntry.name + ' : ' + bestEntry.score.toString().padStart(7, '0'), boxX + width * 0.02, boxY + width * 0.052);
  } else {
    text('まだ　きろくがありません', boxX + width * 0.02, boxY + width * 0.052);
  }
}

function drawCountdownScreen() {
  if (!countdownActive) return;

  let elapsed = millis() - countdownStart;
  if (elapsed >= countdownDuration) {
    countdownActive = false;
    countdownLastCount = null;
    startMusic();
    return;
  }

  noStroke();
  fill(0, 165);
  rect(0, 0, width, height);

  let count = 3 - floor(elapsed / 1000);
  playCountSoundWhenCountChanges(count);
  let romanCounts = ['I', 'II', 'III'];
  let label = count > 0 ? romanCounts[count - 1] : 'START';
  drawStylishCountdownLabel(label, count > 0);
}

function drawStylishCountdownLabel(label, isCount) {
  let labelSize = isCount ? width * 0.17 : width * 0.085;

  textAlign(CENTER, CENTER);
  textFont('Georgia');
  textStyle(BOLDITALIC);
  textSize(labelSize);

  drawingContext.shadowBlur = width * 0.035;
  drawingContext.shadowColor = 'rgba(255, 230, 160, 0.95)';
  stroke(255, 226, 145, 210);
  strokeWeight(width * 0.006);
  fill(255, 255, 245);
  text(label, width / 2, height / 2);

  drawingContext.shadowBlur = width * 0.012;
  drawingContext.shadowColor = 'rgba(160, 70, 255, 0.8)';
  noStroke();
  fill(255, 255, 255, 235);
  text(label, width / 2, height / 2 - width * 0.004);
  drawingContext.shadowBlur = 0;
  textStyle(NORMAL);
}

function drawSettingsScreen() {
  if (!settingsScreenActive) return;

  playStartMusic();
  background(0);

  let boxX = width * 0.08;
  let boxY = height * 0.08;
  let boxW = width * 0.84;
  let boxH = height * 0.84;
  let pad = width * 0.035;
  let lineH = width * 0.029;

  stroke(255);
  strokeWeight(2);
  fill(0);
  rect(boxX, boxY, boxW, boxH, 2);

  fill(255);
  noStroke();
  textFont('monospace');
  textStyle(BOLD);
  textAlign(LEFT, TOP);
  textSize(width * 0.026);
  text('せっていをみる', boxX + pad, boxY + pad);

  textSize(width * 0.019);
  let x = boxX + pad;
  let y = boxY + pad + lineH * 1.8;
  text('コンセプト：勇者の挑戦に合わせて、ノーツを獲得し敵体力を削る音ゲー。', x, y);
  y += lineH;
  text('キー：左から S / D / F / J / K / L。押している間だけプレイヤーが出る。', x, y);
  y += lineH;
  text('同時に出せるプレイヤー：最大3つ。ノーツと重なれば獲得。', x, y);
  y += lineH;
  text('急所：ノーツがバーと交差する瞬間に対応キーを押すと、追加で2000削る。', x, y);

  y += lineH * 1.55;
  textSize(width * 0.021);
  text('ノーツ', x, y);
  y += lineH * 1.1;
  drawSettingsNoteRow(x, y, 'normal', '攻撃ノーツ：獲得すると敵体力を削る。連続獲得でメラ系が出る。');
  y += lineH * 1.35;
  drawSettingsNoteRow(x, y, 'hoimi', 'ホイミノーツ：獲得するとライフが1つ回復する。');
  y += lineH * 1.35;
  drawSettingsNoteRow(x, y, 'red', '会心の一撃：獲得すると敵体力を追加で5000削る。外してもライフは減らない。');
  y += lineH * 1.35;
  drawSettingsObstacleRow(x, y, 'ドルマノーツ：当たるとライフが減る。画面外に出てもアウトではない。');
  y += lineH * 1.35;
  drawSettingsHoldRow(x, y, 'つるぎのまい：バーに触れている間、対応キーを押し続けて獲得。');

  y += lineH * 1.45;
  fill(255);
  textSize(width * 0.018);
  text('メラ系：5連続でメラ、10連続でメラミ、15連続でメラゾーマ。', x, y, width * 0.74);
  y += lineH * 0.9;
  text('20連続でメラガイアー、30連続以降は10回ごとにメラガイアー・極が出る。', x, y, width * 0.74);

  y += lineH * 1.25;
  fill(255);
  textSize(width * 0.018);
  text('Enter / Space / クリック：もどる', x, y);
}

function drawSettingsNoteRow(x, y, type, description) {
  let sampleSize = width * 0.026;
  drawNoteShape(x + sampleSize, y + sampleSize * 0.55, sampleSize, type);
  fill(255);
  noStroke();
  textFont('monospace');
  textStyle(BOLD);
  textAlign(LEFT, TOP);
  textSize(width * 0.018);
  text(description, x + sampleSize * 2.5, y, width * 0.68);
}

function drawSettingsObstacleRow(x, y, description) {
  let sampleSize = width * 0.023;
  drawObstacleNoteShape(x + sampleSize, y + sampleSize * 0.55, sampleSize);
  fill(255);
  noStroke();
  textFont('monospace');
  textStyle(BOLD);
  textAlign(LEFT, TOP);
  textSize(width * 0.018);
  text(description, x + sampleSize * 2.8, y, width * 0.68);
}

function drawSettingsHoldRow(x, y, description) {
  let sampleSize = width * 0.02;
  stroke(255, 80, 80);
  strokeWeight(sampleSize * 0.35);
  line(x + sampleSize, y, x + sampleSize, y + sampleSize * 1.4);
  drawNoteShape(x + sampleSize, y, sampleSize, 'hold');
  drawNoteShape(x + sampleSize, y + sampleSize * 1.4, sampleSize, 'hold');
  fill(255);
  noStroke();
  textFont('monospace');
  textStyle(BOLD);
  textAlign(LEFT, TOP);
  textSize(width * 0.018);
  text(description, x + sampleSize * 2.8, y - sampleSize * 0.35, width * 0.68);
}

function getNameGridLayout() {
  let gridW = width * 0.84;
  let gridH = width * 0.32;
  let gridX = (width - gridW) / 2;
  let gridY = height * 0.22;
  let maxCols = 16;
  let doneW = width * 0.2;
  let doneH = width * 0.055;

  return {
    x: gridX,
    y: gridY,
    w: gridW,
    h: gridH,
    cellW: gridW / maxCols,
    cellH: gridH / nameGrid.length,
    doneX: gridX + gridW - doneW,
    doneY: gridY + gridH + width * 0.04,
    doneW: doneW,
    doneH: doneH
  };
}

function drawNameScreen() {
  if (!nameScreenActive) return;

  playStartMusic();
  keepNameInputFocused();
  updateNameCursorHold();
  syncNameDraftFromInput();
  background(0);

  drawNamePreviewBox();

  let layout = getNameGridLayout();
  stroke(255);
  strokeWeight(2);
  fill(0);
  rect(layout.x, layout.y, layout.w, layout.h, 3);

  textFont('monospace');
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  textSize(width * 0.023);

  let currentGrid = getCurrentNameGrid();
  for (let row = 0; row < currentGrid.length; row++) {
    for (let col = 0; col < currentGrid[row].length; col++) {
      let cellX = layout.x + layout.cellW * col + layout.cellW / 2;
      let cellY = layout.y + layout.cellH * row + layout.cellH / 2;
      if (row === nameCursorRow && col === nameCursorCol) {
        fill(255, 210);
        text('▶', cellX - layout.cellW * 0.36, cellY);
      }
      fill(255);
      noStroke();
      text(currentGrid[row][col], cellX, cellY);
    }
  }

  drawNameDoneButton(layout);
  drawNameHelpBox(layout);
}

function drawNamePreviewBox() {
  let boxW = width * 0.34;
  let boxH = width * 0.075;
  let boxX = (width - boxW) / 2;
  let boxY = height * 0.055;
  let displayName = getNamePreviewText().padEnd(4, '＊');

  fill(255);
  noStroke();
  textFont('monospace');
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  textSize(width * 0.046);
  text(displayName, boxX + boxW / 2, boxY + boxH / 2);
}

function drawNameDoneButton(layout) {
  stroke(255);
  strokeWeight(2);
  fill(0);
  rect(layout.doneX, layout.doneY, layout.doneW, layout.doneH, 3);
  fill(255);
  noStroke();
  textFont('monospace');
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  textSize(width * 0.02);
  text('おわる', layout.doneX + layout.doneW / 2, layout.doneY + layout.doneH / 2);
}

function drawNameHelpBox(layout) {
  let boxW = width * 0.58;
  let boxH = width * 0.12;
  let boxX = (width - boxW) / 2;
  let boxY = layout.doneY + layout.doneH + width * 0.05;
  let message = playerNameDraft.length > 4
    ? 'その名前は　使えません！'
    : '名前を　4文字までで　入れてください。';

  stroke(255);
  strokeWeight(2);
  fill(0);
  rect(boxX, boxY, boxW, boxH, 3);
  fill(255);
  noStroke();
  textFont('monospace');
  textStyle(BOLD);
  textAlign(LEFT, CENTER);
  textSize(width * 0.022);
  text(message, boxX + width * 0.03, boxY + boxH * 0.42);
  text('Enter：決定　Backspace：もどる　Esc：やめる', boxX + width * 0.03, boxY + boxH * 0.72);
}

function checkEnding() {
  if (!musicStarted || gameOver || ending) return;

  if (currentSongTime() >= chartDuration + endingDelay) {
    triggerEnding();
  }
}

function triggerEnding() {
  let finalScore = calculateFinalScore() + 100000;
  ending = true;
  endingMusicAllowed = true;
  endingStart = millis();
  endingTypedCount = 0;
  rankingTypedCount = 0;
  musicStarted = false;
  notes = [];
  obstacleNotes = [];
  holdNotes = [];
  activePlayerColumns = [];
  lastLanePressTimes = [-999, -999, -999, -999, -999, -999];
  endingScoreText = 'SCORE : ' + finalScore.toString().padStart(7, '0');
  registerRankingScore(playerName, finalScore);
  endingRankingText = createRankingText();

  if (youtubeReady && youtubePlayer) {
    fadeOutYoutubePlayer(youtubePlayer, 100, audioFadeDuration, function () {
      youtubePlayer.pauseVideo();
      youtubePlayer.setVolume(100);
      playEndingMusic();
    });
  } else {
    playEndingMusic();
  }
}

function playEndingMusic() {
  if (!ending || !endingMusicAllowed || !endingMusicReady || !endingMusicPlayer) return;

  stopStartMusic();
  endingMusicPlayer.unMute();
  endingMusicPlayer.seekTo(0, true);
  endingMusicPlayer.setVolume(100);
  endingMusicPlayer.playVideo();
}

function stopEndingMusic() {
  endingMusicAllowed = false;
  if (!endingMusicReady || !endingMusicPlayer) return;

  fadeOutYoutubePlayer(endingMusicPlayer, 100, audioFadeDuration, function () {
    endingMusicPlayer.mute();
    endingMusicPlayer.setVolume(0);
    endingMusicPlayer.stopVideo();
    endingMusicPlayer.pauseVideo();
    endingMusicPlayer.seekTo(0, true);
  });
}

function fadeOutPreviousMusicBeforeGame() {
  stopEndingMusic();
  stopStartMusic();
}

function fadeOutYoutubePlayer(player, fromVolume, duration, onComplete) {
  if (!player) return;

  cancelAudioFade(player);
  let startVolume = getYoutubePlayerVolume(player, fromVolume);
  let state = getYoutubePlayerState(player);
  if (state !== null && state !== YT.PlayerState.PLAYING && state !== YT.PlayerState.BUFFERING) {
    if (onComplete) onComplete();
    return;
  }

  audioFadeTasks.push({
    player: player,
    fromVolume: startVolume,
    duration: duration,
    startedAt: millis(),
    onComplete: onComplete
  });
}

function updateAudioFades() {
  for (let i = audioFadeTasks.length - 1; i >= 0; i--) {
    let task = audioFadeTasks[i];
    let progress = constrain((millis() - task.startedAt) / task.duration, 0, 1);
    let volume = floor(task.fromVolume * (1 - progress));

    try {
      task.player.setVolume(volume);
    } catch (error) {}

    if (progress >= 1) {
      audioFadeTasks.splice(i, 1);
      try {
        task.player.setVolume(0);
      } catch (error) {}
      if (task.onComplete) task.onComplete();
    }
  }
}

function cancelAudioFade(player) {
  audioFadeTasks = audioFadeTasks.filter(function (task) {
    return task.player !== player;
  });
}

function isAudioFading(player) {
  return audioFadeTasks.some(function (task) {
    return task.player === player;
  });
}

function getYoutubePlayerVolume(player, fallbackVolume) {
  try {
    let volume = player.getVolume();
    if (typeof volume === 'number') return volume;
  } catch (error) {}

  return fallbackVolume;
}

function getYoutubePlayerState(player) {
  try {
    return player.getPlayerState();
  } catch (error) {}

  return null;
}

function calculateFinalScore() {
  let shavedScore = maxMeterScore - meterScore;
  return shavedScore;
}

function loadRankingEntries() {
  try {
    for (let oldKey of oldRankingStorageKeys) {
      localStorage.removeItem(oldKey);
    }
    let savedRanking = localStorage.getItem(rankingStorageKey);
    rankingEntries = savedRanking ? cleanRankingEntries(JSON.parse(savedRanking)) : [];
  } catch (error) {
    rankingEntries = [];
  }

  syncRankingEntriesFromServer();
}

function saveRankingEntries() {
  try {
    localStorage.setItem(rankingStorageKey, JSON.stringify(rankingEntries));
  } catch (error) {}
}

function registerRankingScore(name, score) {
  rankingEntries.push({
    name: name || 'ゆうしゃ',
    score: score
  });
  rankingEntries = cleanRankingEntries(rankingEntries);
  saveRankingEntries();
  postRankingScoreToServer(name, score);
}

function cleanRankingEntries(entries) {
  if (!Array.isArray(entries)) return [];

  return entries
    .filter(function (entry) {
      return entry && typeof entry === 'object';
    })
    .map(function (entry) {
      return {
        name: String(entry.name || 'ゆうしゃ').slice(0, 4),
        score: max(0, floor(Number(entry.score) || 0))
      };
    })
    .sort(function (a, b) {
      return b.score - a.score;
    })
    .slice(0, 5);
}

function applyServerRanking(entries) {
  rankingEntries = cleanRankingEntries(entries);
  saveRankingEntries();
  if (ending) {
    endingRankingText = createRankingText();
  }
}

function syncRankingEntriesFromServer() {
  if (rankingSyncInFlight || !window.fetch || location.protocol === 'file:') return;

  rankingSyncInFlight = true;
  fetch(rankingApiPath, {
    cache: 'no-store'
  })
    .then(function (response) {
      if (!response.ok) throw new Error('ranking fetch failed');
      return response.json();
    })
    .then(function (entries) {
      applyServerRanking(entries);
    })
    .catch(function () {})
    .finally(function () {
      rankingSyncInFlight = false;
    });
}

function postRankingScoreToServer(name, score) {
  if (!window.fetch || location.protocol === 'file:') return;

  fetch(rankingApiPath, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      name: name || 'ゆうしゃ',
      score: score
    })
  })
    .then(function (response) {
      if (!response.ok) throw new Error('ranking post failed');
      return response.json();
    })
    .then(function (entries) {
      applyServerRanking(entries);
    })
    .catch(function () {});
}

function createRankingText() {
  let lines = ['RANKING'];

  for (let i = 0; i < 5; i++) {
    let entry = rankingEntries[i];
    if (entry) {
      lines.push((i + 1) + ' ' + entry.name.padEnd(4, '　') + ' ' + entry.score.toString().padStart(7, '0'));
    } else {
      lines.push((i + 1) + ' ---- 0000000');
    }
  }

  return lines.join('\n');
}

function drawLifeBar(barY, lifeBarY, lifeBarH) {
  let barW = width * 0.52;
  let barX = (width - barW) / 2;
  let radius = lifeBarH * 0.45;
  let fillW = barW * (lifeSegments / maxLifeSegments);
  let lifeColor = color(170, 255, 30);

  if (lifeSegments <= 1) {
    lifeColor = color(255, 35, 35);
  } else if (lifeSegments <= maxLifeSegments / 2) {
    lifeColor = color(255, 170, 30);
  }

  stroke(255);
  strokeWeight(2);
  fill(0, 190);
  rect(barX, lifeBarY, barW, lifeBarH, radius);

  if (fillW > 0) {
    noStroke();
    fill(lifeColor);
    rect(barX, lifeBarY, fillW, lifeBarH, radius);
  }

  drawLifeBarEffects(barX, barW, lifeBarY, lifeBarH);
  drawHoimiEffects(barX, barW, lifeBarY, lifeBarH);

  stroke(115, 145, 115, 210);
  strokeWeight(2);
  drawingContext.setLineDash([5, 6]);
  for (let i = 1; i < maxLifeSegments; i++) {
    let x = barX + (barW / maxLifeSegments) * i;
    line(x, lifeBarY + 3, x, lifeBarY + lifeBarH - 3);
  }
  drawingContext.setLineDash([]);
}

function drawPlayerName(lifeBarY, lifeBarH) {
  fill(255);
  noStroke();
  textFont('monospace');
  textStyle(BOLD);
  textAlign(CENTER, BOTTOM);
  textSize(width * 0.03);
  text(playerName, width / 2, lifeBarY - lifeBarH * 0.55);
}

function drawLifeBarEffects(barX, barW, lifeBarY, lifeBarH) {
  for (let i = lifeBarEffects.length - 1; i >= 0; i--) {
    let effect = lifeBarEffects[i];
    let age = millis() - effect.born;
    let duration = effect.duration;

    if (age > duration) {
      lifeBarEffects.splice(i, 1);
      continue;
    }

    let progress = age / duration;
    let alpha = 210 * (1 - progress);
    let segmentW = barW / maxLifeSegments;
    let x = barX + segmentW * effect.segmentIndex;
    let visibleW = segmentW * (1 - progress);
    let gradient = drawingContext.createLinearGradient(x, 0, x + segmentW, 0);

    gradient.addColorStop(0, `rgba(255, 255, 255, ${alpha / 255})`);
    gradient.addColorStop(0.45, `rgba(255, 210, 30, ${(alpha * 0.75) / 255})`);
    gradient.addColorStop(1, `rgba(255, 0, 0, 0)`);

    drawingContext.save();
    drawingContext.fillStyle = gradient;
    drawingContext.fillRect(x + segmentW - visibleW, lifeBarY, visibleW, lifeBarH);
    drawingContext.restore();
  }
}

function createHoimiEffect() {
  hoimiEffects.push({
    born: millis(),
    duration: 900
  });
}

function drawHoimiEffects(barX, barW, lifeBarY, lifeBarH) {
  colorMode(HSB, 360, 100, 100, 255);
  blendMode(BLEND);

  for (let i = hoimiEffects.length - 1; i >= 0; i--) {
    let effect = hoimiEffects[i];
    let age = millis() - effect.born;

    if (age > effect.duration) {
      hoimiEffects.splice(i, 1);
      continue;
    }

    let progress = age / effect.duration;
    let alpha = 190 * (1 - progress);
    let cx = barX + barW / 2;
    let cy = lifeBarY + lifeBarH / 2;
    let radiusX = barW * (0.32 + progress * 0.18);
    let radiusY = lifeBarH * (1.1 + progress * 1.8);
    let spin = progress * TWO_PI * 2.4;

    drawingContext.shadowBlur = lifeBarH * 0.6;
    drawingContext.shadowColor = 'rgba(160, 255, 0, 0.85)';
    noFill();
    strokeWeight(2);

    for (let arcIndex = 0; arcIndex < 3; arcIndex++) {
      stroke(95, 95, 100, alpha * (1 - arcIndex * 0.18));
      let start = spin + arcIndex * TWO_PI / 3;
      arc(cx, cy, radiusX * 2, radiusY * 2, start, start + PI * 0.85);
    }

    noStroke();
    fill(95, 95, 100, alpha);
    for (let dot = 0; dot < 5; dot++) {
      let angle = spin + dot * TWO_PI / 8;
      let px = cx + cos(angle) * radiusX;
      let py = cy + sin(angle) * radiusY;
      circle(px, py, lifeBarH * 0.22 * (1 - progress * 0.4));
    }
  }

  drawingContext.shadowBlur = 0;
  blendMode(BLEND);
  colorMode(RGB, 255);
}

function drawDangerOverlay() {
  if (lifeSegments > 1) return;

  let alpha = 45 + 65 * abs(sin(millis() * 0.008));
  noStroke();
  fill(255, 0, 0, alpha);
  rect(0, 0, width, height);
}

function triggerGameOver() {
  if (gameOver) return;

  gameOver = true;
  gameOverStart = millis();
  gameOverMusicPaused = false;
  gameOverTypedCount = 0;
  gameOverScore = calculateFinalScore();
  gameOverScoreText = 'SCORE : ' + gameOverScore.toString().padStart(7, '0');
  registerRankingScore(playerName, gameOverScore);
  musicStarted = false;
  notes = [];
  obstacleNotes = [];
  holdNotes = [];
  activePlayerColumns = [];
  lastLanePressTimes = [-999, -999, -999, -999, -999, -999];

  if (youtubeReady && youtubePlayer) {
    youtubePlayer.setVolume(100);
  }

  gameOverSfxRequested = true;
  gameOverSfxLastAttempt = -1000;
  playGameOverMusic();
}

function playGameOverMusic() {
  if (!gameOver || !gameOverSfxRequested || !gameoverSfxReady || !gameoverSfxPlayer) return;
  if (!audioGestureReceived) return;
  if (millis() - gameOverSfxLastAttempt < gameOverSfxRetryInterval) return;

  gameOverSfxLastAttempt = millis();
  gameoverSfxPlayer.seekTo(0, true);
  gameoverSfxPlayer.unMute();
  gameoverSfxPlayer.setVolume(100);
  gameoverSfxPlayer.playVideo();
}

function updateGameOverMusicFade() {
  if (!gameOver || gameOverMusicPaused || !youtubeReady || !youtubePlayer) return;

  let fadeProgress = constrain((millis() - gameOverStart) / gameOverMusicFadeDuration, 0, 1);
  let volume = floor(100 * (1 - fadeProgress));
  youtubePlayer.setVolume(volume);

  if (fadeProgress >= 1) {
    youtubePlayer.pauseVideo();
    youtubePlayer.setVolume(100);
    gameOverMusicPaused = true;
  }
}

function drawGameOverOverlay() {
  if (!gameOver) return;

  let age = millis() - gameOverStart;
  let fade = constrain(age / 900, 0, 1);
  noStroke();
  fill(0, 235 * fade);
  rect(0, 0, width, height);

  if (age < gameOverTextDelay) return;

  let boxW = width * 0.78;
  let boxH = width * 0.25;
  let boxX = (width - boxW) / 2;
  let boxY = height * 0.38;
  let cut = width * 0.026;
  let visibleCount = min(
    gameOverMessage.length,
    floor((age - gameOverTextDelay) / gameOverTextSpeed)
  );
  playTypingClickWhenCountIncreases(visibleCount, 'gameOver');
  let visibleText = gameOverMessage.substring(0, visibleCount);

  drawCutCornerBox(boxX, boxY, boxW, boxH, cut);

  fill(255);
  noStroke();
  textFont('monospace');
  textStyle(BOLD);
  textSize(width * 0.026);
  textAlign(LEFT, TOP);
  text(visibleText, boxX + cut * 1.4, boxY + cut * 1.25, boxW - cut * 2.8, boxH - cut * 2);

  if (isGameOverMessageComplete()) {
    drawGameOverScore();
    drawGameOverButton();
  }
}

function drawGameOverScore() {
  let boxW = width * 0.44;
  let boxH = width * 0.075;
  let boxX = (width - boxW) / 2;
  let boxY = height * 0.66;
  let cut = width * 0.012;

  drawCutCornerBox(boxX, boxY, boxW, boxH, cut);

  fill(255);
  noStroke();
  textFont('monospace');
  textStyle(BOLD);
  textSize(width * 0.026);
  textAlign(CENTER, CENTER);
  text(gameOverScoreText, boxX + boxW / 2, boxY + boxH / 2);
}

function isGameOverMessageComplete() {
  if (!gameOver) return false;

  return millis() - gameOverStart >= gameOverTextDelay + gameOverMessage.length * gameOverTextSpeed;
}

function getGameOverButtonRect() {
  let buttonW = width * 0.2;
  let buttonH = width * 0.08;

  return {
    x: width * 0.66,
    y: height * 0.76,
    w: buttonW,
    h: buttonH
  };
}

function drawGameOverButton() {
  let button = getGameOverButtonRect();
  let cut = width * 0.014;

  drawCutCornerBox(button.x, button.y, button.w, button.h, cut);

  fill(255);
  noStroke();
  textFont('monospace');
  textStyle(BOLD);
  textSize(width * 0.026);
  textAlign(LEFT, CENTER);
  let textX = button.x + cut * 1.6;
  let textY = button.y + button.h / 2;
  let arrowAlpha = 80 + 175 * abs(sin(millis() * 0.008));
  fill(255, arrowAlpha);
  text('▶', textX, textY);
  fill(255);
  text('はい', textX + textWidth('▶') * 1.15, textY);
}

function drawEndingOverlay() {
  if (!ending) return;

  let age = millis() - endingStart;
  let imageAlpha = constrain(age / 1800, 0, 1);
  let scoreDelay = 2200;
  let scoreSpeed = 90;

  noStroke();
  fill(0, 255);
  rect(0, 0, width, height);

  if (endingImage) {
    tint(255, 255 * imageAlpha);
    drawCoverStillImage(endingImage, 0, 0, width, height);
    noTint();
  } else {
    fill(255, 255 * imageAlpha);
    textAlign(CENTER, CENTER);
    textFont('serif');
    textStyle(ITALIC);
    textSize(width * 0.12);
    text('Fin', width / 2, height * 0.42);
  }

  if (age < scoreDelay) return;

  let visibleCount = min(
    endingScoreText.length,
    floor((age - scoreDelay) / scoreSpeed)
  );
  playTypingClickWhenCountIncreases(visibleCount, 'ending');

  fill(255);
  noStroke();
  textFont('monospace');
  textStyle(BOLD);
  textSize(width * 0.04);
  textAlign(CENTER, CENTER);
  text(endingScoreText.substring(0, visibleCount), width / 2, height * 0.76);

  drawEndingRanking(age, scoreDelay, scoreSpeed);
}

function isEndingMessageComplete() {
  if (!ending) return false;

  let scoreDelay = 2200;
  let scoreSpeed = 90;
  let rankingDelay = scoreDelay + endingScoreText.length * scoreSpeed + 500;
  return millis() - endingStart >= rankingDelay + endingRankingText.length * scoreSpeed;
}

function drawEndingRanking(age, scoreDelay, scoreSpeed) {
  let rankingDelay = scoreDelay + endingScoreText.length * scoreSpeed + 500;
  if (age < rankingDelay) return;

  let visibleCount = min(
    endingRankingText.length,
    floor((age - rankingDelay) / scoreSpeed)
  );
  playRankingTypingClick(visibleCount);

  let boxW = width * 0.48;
  let boxH = width * 0.24;
  let boxX = (width - boxW) / 2;
  let boxY = height * 0.51;

  stroke(255);
  strokeWeight(2);
  fill(0, 210);
  rect(boxX, boxY, boxW, boxH, 3);

  fill(255);
  noStroke();
  textFont('monospace');
  textStyle(BOLD);
  textSize(width * 0.023);
  textAlign(LEFT, TOP);
  text(endingRankingText.substring(0, visibleCount), boxX + width * 0.035, boxY + width * 0.025);
}

function playRankingTypingClick(visibleCount) {
  if (visibleCount > rankingTypedCount) {
    if (visibleCount % 2 === 0) {
      playTypingClickSound();
    }
    rankingTypedCount = visibleCount;
  }
}

function drawCoverStillImage(img, x, y, w, h) {
  let canvasRatio = w / h;
  let imageRatio = img.width / img.height;
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;

  if (imageRatio > canvasRatio) {
    sw = img.height * canvasRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / canvasRatio;
    sy = (img.height - sh) / 2;
  }

  image(img, x, y, w, h, sx, sy, sw, sh);
}

function drawCutCornerBox(x, y, w, h, cut) {
  fill(0, 230);
  stroke(255);
  strokeWeight(3);
  beginShape();
  vertex(x + cut, y);
  vertex(x + w - cut, y);
  vertex(x + w - cut, y + cut);
  vertex(x + w, y + cut);
  vertex(x + w, y + h - cut);
  vertex(x + w - cut, y + h - cut);
  vertex(x + w - cut, y + h);
  vertex(x + cut, y + h);
  vertex(x + cut, y + h - cut);
  vertex(x, y + h - cut);
  vertex(x, y + cut);
  vertex(x + cut, y + cut);
  endShape(CLOSE);
}

function drawMeter() {
  let meterW = width * 0.76;
  let meterH = width * 0.035;
  let meterX = width * 0.12;
  let meterY = width * 0.045;
  let fillRatio = constrain(meterScore / maxMeterScore, 0, 1);
  let innerPad = meterH * 0.2;
  let innerW = (meterW - innerPad * 2) * fillRatio;
  let shakeAge = millis() - meterShakeStart;
  let shakePower = 0;

  if (shakeAge < meterShakeDuration) {
    shakePower = (1 - shakeAge / meterShakeDuration) * width * 0.006;
    meterX += random(-shakePower, shakePower);
    meterY += random(-shakePower, shakePower);
  }

  stroke(220, 170, 35);
  strokeWeight(3);
  fill(0, 210);
  rect(meterX, meterY, meterW, meterH, meterH * 0.18);
  drawEnemyHealthFrame(meterX, meterY, meterW, meterH);

  if (innerW > 0) {
    let fillX = meterX + innerPad;
    let fillY = meterY + innerPad;
    let fillH = meterH - innerPad * 2;

    drawingContext.shadowBlur = meterH * 0.22;
    drawingContext.shadowColor = 'rgba(255, 0, 170, 0.95)';
    noStroke();
    fill(210, 0, 130, 230);
    rect(fillX, fillY, innerW, fillH, meterH * 0.12);
    drawingContext.shadowBlur = 0;

    let bottomShadow = drawingContext.createLinearGradient(0, fillY + fillH * 0.35, 0, fillY + fillH);
    bottomShadow.addColorStop(0, 'rgba(20, 0, 20, 0)');
    bottomShadow.addColorStop(1, 'rgba(20, 0, 20, 0.58)');
    drawingContext.save();
    drawingContext.fillStyle = bottomShadow;
    drawingContext.fillRect(fillX, fillY, innerW, fillH);
    drawingContext.restore();
  }

  drawEnemyHealthLabel(meterX, meterY, meterW, meterH);
}

function drawEnemyHealthLabel(x, y, w, h) {
  fill(255);
  noStroke();
  textFont('monospace');
  textStyle(BOLD);
  textSize(width * 0.025);
  textAlign(CENTER, BOTTOM);
  text('勇者の挑戦', x + w / 2, y - h * 0.12);
}

function drawEnemyHealthFrame(x, y, w, h) {
  let gold = color(245, 190, 45);
  let spike = h * 0.55;

  stroke(gold);
  strokeWeight(2);
  fill(gold);
  triangle(x, y, x + spike, y, x, y + spike);
  triangle(x + w, y, x + w - spike, y, x + w, y + spike);
  triangle(x, y + h, x + spike, y + h, x, y + h - spike);
  triangle(x + w, y + h, x + w - spike, y + h, x + w, y + h - spike);
}

function getMeterRightTarget() {
  let meterW = width * 0.76;
  let meterH = width * 0.035;
  let meterX = width * 0.12;
  let meterY = width * 0.045;
  let innerPad = meterH * 0.2;
  let fillRatio = constrain(meterScore / maxMeterScore, 0, 1);

  return {
    x: meterX + innerPad + (meterW - innerPad * 2) * fillRatio,
    y: meterY + meterH / 2
  };
}

function createMeterBurst(beforeScore, particleCount) {
  let meterW = width * 0.76;
  let meterH = width * 0.035;
  let meterX = width * 0.12;
  let meterY = width * 0.045;
  let innerPad = meterH * 0.2;
  let beforeRatio = constrain(beforeScore / maxMeterScore, 0, 1);
  let burstX = meterX + innerPad + (meterW - innerPad * 2) * beforeRatio;
  let burstY = meterY + meterH / 2;
  let count = particleCount || 2;

  for (let i = 0; i < count; i++) {
    let angle = random(TWO_PI);
    let speed = random(0.8, 2.8);
    meterParticles.push({
      x: burstX,
      y: burstY,
      vx: cos(angle) * speed,
      vy: sin(angle) * speed,
      size: random(meterH * 0.08, meterH * 0.24),
      sides: floor(random(3, 7)),
      rotation: random(TWO_PI),
      spin: random(-0.12, 0.12),
      born: millis(),
      life: random(360, 620)
    });
  }
}

function drawMeterParticles() {
  colorMode(HSB, 360, 100, 100, 255);
  blendMode(ADD);

  for (let i = meterParticles.length - 1; i >= 0; i--) {
    let particle = meterParticles[i];
    let age = millis() - particle.born;

    if (age > particle.life) {
      meterParticles.splice(i, 1);
      continue;
    }

    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vx *= 0.95;
    particle.vy *= 0.95;
    particle.rotation += particle.spin;

    let lifeRatio = 1 - age / particle.life;
    let blink = 0.3 + 0.7 * abs(sin(age * 0.04));
    let alpha = 180 * lifeRatio * blink;

    drawingContext.shadowBlur = particle.size * 0.35;
    drawingContext.shadowColor = 'rgba(255, 0, 180, 0.55)';
    noStroke();
    fill(315, 55, 100, alpha);
    drawPolygon(particle.x, particle.y, particle.size, particle.sides, particle.rotation);
  }

  drawingContext.shadowBlur = 0;
  blendMode(BLEND);
  colorMode(RGB, 255);
}

function drawPolygon(x, y, radius, sides, rotation) {
  beginShape();
  for (let i = 0; i < sides; i++) {
    let angle = rotation + TWO_PI * i / sides;
    vertex(x + cos(angle) * radius, y + sin(angle) * radius);
  }
  endShape(CLOSE);
}

function drawLineDots(lineStart, columnWidth, lineY, dotSize) {
  noStroke();
  fill(150);
  for (let i = 0; i < noteColumns; i++) {
    let x = lineStart + columnWidth * i;
    circle(x, lineY, dotSize);

    fill(220);
    textAlign(CENTER, CENTER);
    textFont('monospace');
    textStyle(BOLD);
    textSize(dotSize * 0.9);
    text(laneKeys[i].toUpperCase(), x, lineY + dotSize * 1.55);
    fill(150);
  }
}

function isPlayerColumnActive(column) {
  return activePlayerColumns.includes(column);
}

function isCriticalHit(column, noteTime, songTime) {
  let pressTime = lastLanePressTimes[column];
  return abs(songTime - noteTime) <= criticalHitWindow && abs(pressTime - noteTime) <= criticalHitWindow;
}

function drawColumnGuides(lineStart, lineEnd, columnWidth, barY) {
  stroke(255, 255, 255, 70);
  strokeWeight(2);
  noFill();

  for (let i = 0; i < noteColumns; i++) {
    let x = lineStart + columnWidth * i;
    line(x, 0, x, barY);
  }

  stroke(255, 255, 255, 110);
  line(lineStart, 0, lineStart, barY);
  line(lineEnd, 0, lineEnd, barY);
}

function spawnNotes() {
  let songTime = currentSongTime();

  while (chartNoteSpawnIndex < chartNotes.length) {
    let chartNote = chartNotes[chartNoteSpawnIndex];
    if (songTime < chartNote.time - noteFallDuration) break;

    chartNote.spawned = true;
    notes.push(chartNote);
    chartNoteSpawnIndex++;
  }
}

function drawNotes(lineStart, columnWidth, lineY, barHeight) {
  let songTime = currentSongTime();

  for (let i = notes.length - 1; i >= 0; i--) {
    let note = notes[i];
    let progress = (songTime - (note.time - noteFallDuration)) / noteFallDuration;
    let noteX = lineStart + columnWidth * note.column;
    let noteSize = barHeight * 0.36;
    let playerSize = barHeight * 0.32;
    note.y = lerp(-noteSize, lineY, progress);

    let playerX = lineStart + columnWidth * note.column;
    let hitRange = (noteSize + playerSize) / 2;
    if (isPlayerColumnActive(note.column) && sq(noteX - playerX) + sq(note.y - lineY) < hitRange * hitRange) {
      let critical = isCriticalHit(note.column, note.time, songTime);
      note.hit = true;
      if (critical) {
        playCriticalSound();
      } else {
        playHitSound();
      }
      applyAcquisitionScore(playerX, lineY, barHeight, note.type, critical);
      if (note.type === 'hoimi') {
        recoverLife();
      }
      if (critical) {
        createCriticalBurst(noteX, note.y, noteSize);
      } else {
        createBurst(noteX, note.y, noteSize, note.type);
      }
      notes.splice(i, 1);
      continue;
    }

    drawNoteShape(noteX, note.y, noteSize, note.type);

    if (songTime > note.time + 0.35) {
      combo = 0;
      applyOut();
      notes.splice(i, 1);
    }
  }
}

function spawnHoldNotes() {
  let songTime = currentSongTime();

  while (chartHoldSpawnIndex < chartHoldNotes.length) {
    let holdNote = chartHoldNotes[chartHoldSpawnIndex];
    if (songTime < holdNote.startTime - noteFallDuration) break;

    holdNote.spawned = true;
    holdNotes.push(holdNote);
    chartHoldSpawnIndex++;
  }
}

function drawHoldNotes(lineStart, columnWidth, lineY, barHeight) {
  let songTime = currentSongTime();

  for (let i = holdNotes.length - 1; i >= 0; i--) {
    let note = holdNotes[i];
    let noteX = lineStart + columnWidth * note.column;
    let noteSize = barHeight * 0.36;
    let startProgress = (songTime - (note.startTime - noteFallDuration)) / noteFallDuration;
    let endProgress = (songTime - (note.endTime - noteFallDuration)) / noteFallDuration;
    let startY = startProgress >= 1 ? lineY : lerp(-noteSize, lineY, startProgress);
    let endY = lerp(-noteSize, lineY, endProgress);
    let isInHoldTime = songTime >= note.startTime && songTime <= note.endTime;
    let isHolding = isPlayerColumnActive(note.column);

    if (isInHoldTime) {
      if (isHolding) {
        if (!note.started) {
          note.started = true;
          note.lastTickTime = songTime;
          playHitSound();
          createBurst(noteX, lineY, noteSize * 0.75, 'hold');
        }
        if (songTime - note.lastTickTime >= 0.24) {
          applyHoldDamage(100);
          note.lastTickTime = songTime;
        }
      } else if (note.started) {
        note.failed = true;
      }
    }

    if (!note.started && songTime > note.startTime + 0.25) {
      note.failed = true;
    }

    if (!note.completed && songTime >= note.endTime) {
      note.completed = true;
      if (note.started && !note.failed && isHolding) {
        applyHoldDamage(1000);
        createBurst(noteX, lineY, noteSize, 'hold');
      }
    }

    drawHoldNoteShape(noteX, startY, endY, noteSize, note.failed);

    if (songTime > note.endTime + 0.45) {
      holdNotes.splice(i, 1);
    }
  }
}

function applyHoldDamage(amount) {
  let beforeScore = meterScore;
  meterScore = max(0, meterScore - amount);
  meterShakeStart = millis();
  createMeterBurst(beforeScore, amount >= 1000 ? 3 : 1);
}

function drawHoldNoteShape(x, startY, endY, size, failed) {
  let topY = min(startY, endY);
  let bottomY = max(startY, endY);
  let alpha = failed ? 80 : 210;

  colorMode(HSB, 360, 100, 100, 255);
  blendMode(ADD);
  drawingContext.shadowBlur = size * 0.04;
  drawingContext.shadowColor = failed ? 'rgba(120, 0, 0, 0.6)' : 'rgba(255, 0, 0, 0.95)';
  stroke(0, 95, 100, alpha);
  strokeWeight(size * 0.28);
  line(x, topY, x, bottomY);
  stroke(330, 80, 100, alpha * 0.5);
  strokeWeight(size * 0.46);
  line(x, topY, x, bottomY);
  blendMode(BLEND);
  drawingContext.shadowBlur = 0;
  colorMode(RGB, 255);

  drawNoteShape(x, startY, size, failed ? 'holdFailed' : 'hold');
  drawNoteShape(x, endY, size, failed ? 'holdFailed' : 'hold');
}

function spawnObstacleNotes() {
  let songTime = currentSongTime();

  while (chartObstacleSpawnIndex < chartObstacleNotes.length) {
    let obstacleNote = chartObstacleNotes[chartObstacleSpawnIndex];
    if (songTime < obstacleNote.time - noteFallDuration) break;

    obstacleNote.spawned = true;
    obstacleNotes.push(obstacleNote);
    chartObstacleSpawnIndex++;
  }
}

function drawObstacleNotes(lineStart, columnWidth, lineY, barHeight) {
  let songTime = currentSongTime();

  for (let i = obstacleNotes.length - 1; i >= 0; i--) {
    let note = obstacleNotes[i];
    let progress = (songTime - (note.time - noteFallDuration)) / noteFallDuration;
    let noteX = lineStart + columnWidth * note.column;
    let noteSize = barHeight * 0.42;
    let playerSize = barHeight * 0.32;
    note.y = lerp(-noteSize, lineY, progress);

    let playerX = lineStart + columnWidth * note.column;
    let hitRange = (noteSize + playerSize) / 2;
    if (isPlayerColumnActive(note.column) && sq(noteX - playerX) + sq(note.y - lineY) < hitRange * hitRange) {
      note.hit = true;
      combo = 0;
      applyOut();
      createObstacleBurst(noteX, note.y, noteSize);
      obstacleNotes.splice(i, 1);
      continue;
    }

    drawObstacleNoteShape(noteX, note.y, noteSize);

    if (songTime > note.time + 0.45) {
      obstacleNotes.splice(i, 1);
    }
  }
}

function drawObstacleNoteShape(x, y, size) {
  let pulse = 0.75 + 0.25 * sin(millis() * 0.012 + x);

  push();
  translate(x, y);
  colorMode(HSB, 360, 100, 100, 255);
  blendMode(ADD);
  noStroke();

  drawingContext.shadowBlur = size * 0.25;
  drawingContext.shadowColor = 'rgba(175, 0, 255, 1)';
  fill(282, 100, 95, 24);
  circle(0, 0, size * 1.85 * pulse);
  fill(292, 100, 85, 52);
  circle(0, 0, size * 1.38);

  blendMode(BLEND);
  drawingContext.shadowBlur = 0;
  fill(0, 0, 0, 245);
  stroke(275, 80, 70, 130);
  strokeWeight(2);
  circle(0, 0, size);

  blendMode(ADD);
  noStroke();
  for (let i = 0; i < 2; i++) {
    let angle = millis() * 0.0025 + i * TWO_PI / 5;
    let radius = size * (0.75 + 0.12 * sin(millis() * 0.006 + i));
    let blink = 0.35 + 0.65 * abs(sin(millis() * 0.01 + i));
    fill(285, 100, 100, 150 * blink);
    circle(cos(angle) * radius, sin(angle) * radius, size * 0.18);
  }

  drawingContext.shadowBlur = 0;
  blendMode(BLEND);
  colorMode(RGB, 255);
  pop();
}

function createObstacleBurst(x, y, size) {
  colorMode(RGB, 255);
  for (let i = 0; i < 2; i++) {
    let angle = random(TWO_PI);
    let speed = random(1, 4);
    meterParticles.push({
      x: x,
      y: y,
      vx: cos(angle) * speed,
      vy: sin(angle) * speed,
      size: random(size * 0.05, size * 0.16),
      sides: floor(random(3, 6)),
      rotation: random(TWO_PI),
      spin: random(-0.1, 0.1),
      born: millis(),
      life: random(350, 650)
    });
  }
}

function playHitSound() {
  if (hitSounds.length === 0) return;

  let sound = hitSounds[hitSoundIndex];
  hitSoundIndex = (hitSoundIndex + 1) % hitSounds.length;
  sound.currentTime = 0;
  sound.volume = 1;
  sound.play().catch(function () {});
}

function playCriticalSound() {
  if (criticalSounds.length === 0) {
    playHitSound();
    return;
  }

  let sound = criticalSounds[criticalSoundIndex];
  criticalSoundIndex = (criticalSoundIndex + 1) % criticalSounds.length;
  sound.currentTime = 0;
  sound.volume = 1;
  sound.play().catch(function () {});
}

function playMagicSound() {
  if (magicSounds.length === 0) return;

  let sound = magicSounds[magicSoundIndex];
  magicSoundIndex = (magicSoundIndex + 1) % magicSounds.length;
  sound.currentTime = 0;
  sound.volume = 1;
  sound.play().catch(function () {});
}

function playBousouMagicSound() {
  if (bousouMagicSounds.length === 0) {
    playMagicSound();
    return;
  }

  let sound = bousouMagicSounds[bousouMagicSoundIndex];
  bousouMagicSoundIndex = (bousouMagicSoundIndex + 1) % bousouMagicSounds.length;
  sound.currentTime = 0;
  sound.volume = 1;
  sound.play().catch(function () {});
}

function playDamageSound() {
  if (damageSounds.length === 0) return;

  let sound = damageSounds[damageSoundIndex];
  damageSoundIndex = (damageSoundIndex + 1) % damageSounds.length;
  sound.currentTime = 0;
  sound.volume = 1;
  sound.play().catch(function () {});

  let layeredSound = damageSounds[damageSoundIndex];
  damageSoundIndex = (damageSoundIndex + 1) % damageSounds.length;
  layeredSound.currentTime = 0;
  layeredSound.volume = 1;
  layeredSound.play().catch(function () {});
}

function playClickSound() {
  if (clickSounds.length === 0) return;

  let sound = clickSounds[clickSoundIndex];
  clickSoundIndex = (clickSoundIndex + 1) % clickSounds.length;
  sound.currentTime = 0;
  sound.volume = 1;
  sound.play().catch(function () {});
}

function playCountSoundWhenCountChanges(count) {
  if (count <= 0 || count === countdownLastCount) return;

  countdownLastCount = count;
  playCountSound();
}

function playCountSound() {
  if (countSounds.length === 0) return;

  let sound = countSounds[countSoundIndex];
  countSoundIndex = (countSoundIndex + 1) % countSounds.length;
  sound.currentTime = 0;
  sound.volume = 1;
  sound.play().catch(function () {});

  let layeredSound = countSounds[countSoundIndex];
  countSoundIndex = (countSoundIndex + 1) % countSounds.length;
  layeredSound.currentTime = 0;
  layeredSound.volume = 0.8;
  setTimeout(function () {
    layeredSound.play().catch(function () {});
  }, 18);
}

function playTypingClickWhenCountIncreases(visibleCount, target) {
  if (target === 'gameOver') {
    if (visibleCount > gameOverTypedCount) {
      if (visibleCount % 2 === 0) {
        playTypingClickSound();
      }
      gameOverTypedCount = visibleCount;
    }
    return;
  }

  if (visibleCount > endingTypedCount) {
    if (visibleCount % 2 === 0) {
      playTypingClickSound();
    }
    endingTypedCount = visibleCount;
  }
}

function playTypingClickSound() {
  if (clickSounds.length === 0) return;

  let sound = clickSounds[clickSoundIndex];
  clickSoundIndex = (clickSoundIndex + 1) % clickSounds.length;
  sound.currentTime = 0;
  sound.volume = 0.45;
  sound.play().catch(function () {});
}

function applyOut() {
  if (lifeSegments <= 0) return;

  playDamageSound();
  combo = 0;
  let lostSegmentIndex = lifeSegments - 1;
  lifeSegments = max(0, lifeSegments - 1);
  screenShakeStart = millis();
  lifeBarEffects.push({
    segmentIndex: lostSegmentIndex,
    born: millis(),
    duration: 260
  });

  if (lifeSegments === 0) {
    triggerGameOver();
  }
}

function recoverLife() {
  lifeSegments = min(maxLifeSegments, lifeSegments + 1);
  playHoimiSound();
  createHoimiEffect();
}

function playHoimiSound() {
  if (!hoimiSfxReady || !hoimiSfxPlayer) return;

  hoimiSfxPlayer.seekTo(0, true);
  hoimiSfxPlayer.playVideo();
}

function drawMusicStatus() {
  if (musicStarted) return;

  noStroke();
  fill(255, 210);
  textAlign(CENTER, CENTER);
  textSize(width * 0.022);
  text('S D F J K L のどれかを押すと曲と譜面が始まります', width / 2, width * 0.105);
}

function drawComboCounter() {
  if (!musicStarted && !gameOver && !ending) return;

  let x = width * 0.82;
  let y = width * 0.115;
  let comboText = combo.toString().padStart(2, '0') + ' COMBO';
  let alpha = combo > 0 ? 245 : 95;

  textAlign(CENTER, CENTER);
  textFont('monospace');
  textStyle(BOLD);
  textSize(width * 0.028);

  if (combo > 0) {
    drawingContext.shadowBlur = width * 0.012;
    drawingContext.shadowColor = 'rgba(255, 0, 180, 0.75)';
  }

  fill(255, alpha);
  noStroke();
  text(comboText, x, y);
  drawingContext.shadowBlur = 0;
}

function applyAcquisitionScore(playerX, playerY, barHeight, noteType, critical) {
  combo++;

  let beforeScore = meterScore;
  let damage = calculateAcquisitionDamage(combo, noteType, critical);

  if (combo % 5 === 0) {
    createMera(playerX, playerY, barHeight);
  }
  if (combo % 10 === 0) {
    createMerami(playerX, playerY, barHeight);
  }
  if (combo % 15 === 0) {
    createMerazoma(playerX, playerY, barHeight);
  }
  if (combo % 20 === 0) {
    createMeragaia(playerX, playerY, barHeight);
  }
  if (combo >= 30 && combo % 10 === 0) {
    createBousouMera(playerX, playerY, barHeight);
  }

  meterScore = max(0, meterScore - damage);
  meterShakeStart = millis();
  createMeterBurst(beforeScore);
}

function createBurst(x, y, size, noteType) {
  let target = getMeterRightTarget();
  let hueBase = noteType === 'hoimi' ? 105 : (noteType === 'red' || noteType === 'hold') ? 0 : 190;

  for (let i = 0; i < 6; i++) {
    let angle = random(TWO_PI);
    let speed = random(2.8, 8.2);
    particles.push({
      x: x,
      y: y,
      px: x,
      py: y,
      vx: cos(angle) * speed,
      vy: sin(angle) * speed,
      tx: target.x,
      ty: target.y,
      size: random(size * 0.18, size * 0.3),
      born: millis(),
      life: random(760, 1050),
      hue: random(hueBase - 18, hueBase + 18),
      ringSize: random(size * 0.52, size * 0.9)
    });
  }
}

function createCriticalBurst(x, y, size) {
  let target = getMeterRightTarget();

  for (let i = 0; i < 10; i++) {
    let angle = random(TWO_PI);
    let speed = random(4.5, 11);
    particles.push({
      x: x,
      y: y,
      px: x,
      py: y,
      vx: cos(angle) * speed,
      vy: sin(angle) * speed,
      tx: target.x,
      ty: target.y,
      size: random(size * 0.22, size * 0.4),
      born: millis(),
      life: random(680, 1050),
      hue: random(-8, 14),
      ringSize: random(size * 0.75, size * 1.25),
      critical: true,
      sides: floor(random(3, 6)),
      rotation: random(TWO_PI),
      spin: random(-0.16, 0.16)
    });
  }
}

function createMera(x, y, barHeight) {
  playMagicSound();
  meraShots.push({
    x: x,
    y: y,
    vy: -width * 0.018,
    size: barHeight * 0.34,
    type: 'mera',
    born: millis(),
    life: 1300
  });
}

function createMerami(x, y, barHeight) {
  playMagicSound();
  meraShots.push({
    x: x,
    y: y,
    vy: -width * 0.022,
    size: barHeight * 0.58,
    type: 'merami',
    born: millis(),
    life: 1500
  });
}

function createMerazoma(x, y, barHeight) {
  playMagicSound();
  meraShots.push({
    x: x,
    y: y,
    vy: -width * 0.026,
    size: barHeight * 0.86,
    type: 'merazoma',
    born: millis(),
    life: 1800
  });
}

function createMeragaia(x, y, barHeight) {
  playMagicSound();
  meraShots.push({
    x: x,
    y: y,
    vy: -width * 0.03,
    size: barHeight * 1.15,
    type: 'meragaia',
    born: millis(),
    life: 2100
  });
}

function createBousouMera(x, y, barHeight) {
  playBousouMagicSound();
  meraShots.push({
    x: x,
    y: y,
    vy: -width * 0.034,
    size: barHeight * 1.45,
    type: 'bousou',
    born: millis(),
    life: 2400
  });
}

function drawMeraShots() {
  colorMode(HSB, 360, 100, 100, 255);
  blendMode(ADD);

  for (let i = meraShots.length - 1; i >= 0; i--) {
    let mera = meraShots[i];
    let age = millis() - mera.born;

    if (age > mera.life || mera.y < -mera.size * 2) {
      meraShots.splice(i, 1);
      continue;
    }

    mera.y += mera.vy;
    let flicker = 0.85 + random(0.35);
    let size = mera.size * flicker;

    let isMerami = mera.type === 'merami';
    let isMerazoma = mera.type === 'merazoma';
    let isMeragaia = mera.type === 'meragaia';
    let isBousou = mera.type === 'bousou';
    drawingContext.shadowBlur = isBousou ? size * 0.45 : isMeragaia ? size * 0.38 : isMerazoma ? size * 0.32 : isMerami ? size * 0.26 : size * 0.2;
    drawingContext.shadowColor = isBousou ? 'rgba(255, 0, 255, 1)' : isMeragaia ? 'rgba(255, 255, 120, 1)' : isMerazoma ? 'rgba(255, 220, 0, 1)' : isMerami ? 'rgba(255, 0, 0, 0.95)' : 'rgba(255, 80, 0, 0.85)';
    noStroke();
    fill(isBousou ? 320 : isMeragaia ? 48 : isMerazoma ? 8 : isMerami ? 0 : 18, 100, 100, isBousou ? 255 : isMeragaia ? 250 : isMerazoma ? 245 : isMerami ? 230 : 200);
    circle(mera.x, mera.y, size);
    fill(isBousou ? 35 : isMeragaia ? 5 : isMerazoma ? 55 : isMerami ? 35 : 45, 100, 100, 235);
    circle(mera.x, mera.y + size * 0.08, size * (isBousou ? 1.05 : isMeragaia ? 0.9 : isMerazoma ? 0.78 : isMerami ? 0.68 : 0.58));
    fill(isBousou ? 190 : isMeragaia ? 285 : isMerazoma ? 290 : isMerami ? 290 : 0, isBousou ? 100 : isMeragaia ? 95 : isMerazoma ? 90 : isMerami ? 85 : 90, 100, isBousou ? 190 : isMeragaia ? 180 : isMerazoma ? 160 : isMerami ? 140 : 150);
    triangle(
      mera.x - size * 0.42, mera.y + size * 0.05,
      mera.x + size * 0.42, mera.y + size * 0.05,
      mera.x, mera.y + size * 0.9
    );
    if (isMerami || isMerazoma || isMeragaia || isBousou) {
      fill(55, 100, 100, 180);
      circle(mera.x, mera.y, size * (isBousou ? 0.7 : isMeragaia ? 0.58 : isMerazoma ? 0.48 : 0.36));
    }
    if (isMerazoma || isMeragaia || isBousou) {
      stroke(isBousou ? 300 : 45, 100, 100, isBousou ? 210 : 170);
      strokeWeight(isBousou ? 6 : isMeragaia ? 5 : 3);
      noFill();
      circle(mera.x, mera.y, size * (isBousou ? 1.85 : isMeragaia ? 1.55 : 1.25));
    }
    if (isMeragaia || isBousou) {
      stroke(isBousou ? 55 : 0, 100, 100, isBousou ? 220 : 150);
      strokeWeight(isBousou ? 4 : 2);
      line(mera.x - size * 0.95, mera.y, mera.x + size * 0.95, mera.y);
      line(mera.x, mera.y - size * 0.95, mera.x, mera.y + size * 0.95);
      if (isBousou) {
        line(mera.x - size * 0.72, mera.y - size * 0.72, mera.x + size * 0.72, mera.y + size * 0.72);
        line(mera.x + size * 0.72, mera.y - size * 0.72, mera.x - size * 0.72, mera.y + size * 0.72);
      }
    }
  }

  drawingContext.shadowBlur = 0;
  blendMode(BLEND);
  colorMode(RGB, 255);
}

function drawParticles() {
  colorMode(HSB, 360, 100, 100, 255);
  blendMode(ADD);

  for (let i = particles.length - 1; i >= 0; i--) {
    let particle = particles[i];
    let age = millis() - particle.born;

    if (age > particle.life) {
      particles.splice(i, 1);
      continue;
    }

    let homing = constrain((age - 90) / 420, 0, 1);
    particle.vx += (particle.tx - particle.x) * 0.006 * homing;
    particle.vy += (particle.ty - particle.y) * 0.006 * homing;
    particle.px = particle.x;
    particle.py = particle.y;
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vx *= 0.93;
    particle.vy *= 0.93;
    if (particle.critical) {
      particle.rotation += particle.spin;
    }

    let lifeRatio = 1 - age / particle.life;
    let blink = particle.critical ? 0.45 + 0.55 * abs(sin(age * 0.055)) : 0.35 + 0.65 * abs(sin(age * 0.035));
    let alpha = 255 * lifeRatio * blink;

    if (particle.critical) {
      drawingContext.shadowBlur = particle.size * 0.85;
      drawingContext.shadowColor = 'rgba(255, 0, 0, 1)';
      stroke(0, 100, 100, alpha * 0.75);
      strokeWeight(max(2, particle.size * 0.42));
      line(particle.px, particle.py, particle.x, particle.y);

      noStroke();
      fill(0, 100, 100, alpha * 0.34);
      circle(particle.x, particle.y, particle.ringSize * (0.82 + lifeRatio * 0.5));
      fill(8, 100, 100, alpha);
      drawPolygon(particle.x, particle.y, particle.size, particle.sides, particle.rotation);

      fill(0, alpha * 0.95);
      drawPolygon(particle.x, particle.y, particle.size * 0.5, particle.sides, -particle.rotation);
    } else {
      drawingContext.shadowBlur = particle.size * 0.55;
      drawingContext.shadowColor = 'rgba(120, 255, 255, 0.95)';
      stroke(particle.hue, 95, 100, alpha * 0.45);
      strokeWeight(max(1, particle.size * 0.32));
      line(particle.px, particle.py, particle.x, particle.y);

      noStroke();
      fill(particle.hue, 90, 100, alpha * 0.2);
      circle(particle.x, particle.y, particle.ringSize * (0.7 + lifeRatio * 0.45));
      fill(particle.hue, 95, 100, alpha);
      circle(particle.x, particle.y, particle.size);
      fill(0, 0, 100, alpha * 0.85);
      circle(particle.x, particle.y, particle.size * 0.42);
    }
  }

  drawingContext.shadowBlur = 0;
  blendMode(BLEND);
  colorMode(RGB, 255);
}

function drawNoteShape(x, y, size, type) {
  let isHoimi = type === 'hoimi';
  let isRed = type === 'red';
  let isHold = type === 'hold';
  let isHoldFailed = type === 'holdFailed';
  let glowOuter = isHoimi ? color(120, 255, 0, 34) : (isHold || isRed) ? color(255, 0, 0, 36) : isHoldFailed ? color(60, 0, 0, 20) : color(0, 255, 255, 34);
  let glowInner = isHoimi ? color(80, 255, 0, 85) : (isHold || isRed) ? color(255, 40, 40, 95) : isHoldFailed ? color(80, 0, 0, 45) : color(0, 170, 255, 85);
  let shadowColor = isHoimi ? 'rgba(160, 255, 0, 1)' : (isHold || isRed) ? 'rgba(255, 0, 0, 1)' : isHoldFailed ? 'rgba(120, 0, 0, 0.5)' : 'rgba(0, 255, 255, 1)';

  push();
  translate(x, y);
  rotate(PI / 4);
  rectMode(CENTER);

  noStroke();
  fill(glowOuter);
  rect(0, 0, size * 1.55, size * 1.55);
  fill(glowInner);
  rect(0, 0, size * 1.08, size * 1.08);

  drawingContext.shadowBlur = size * 0.07;
  drawingContext.shadowColor = shadowColor;
  noFill();
  stroke((isHold || isRed) ? color(255, 80, 80) : isHoldFailed ? color(120, 60, 60) : color(255));
  strokeWeight(3);
  rect(0, 0, size, size);

  noStroke();
  fill((isHold || isRed) ? color(255, 60, 60) : isHoldFailed ? color(100, 40, 40) : color(255));
  rect(0, 0, size / 4, size / 4);
  drawingContext.shadowBlur = 0;

  pop();
}

function drawPixelBackground() {
  if (!pixelBg) return;

  if (millis() - lastPixelBgUpdate > pixelBgUpdateInterval) {
    updatePixelBackground();
  }

  image(pixelBg, 0, 0, width, height);
}

function drawVerticalSlideImage(img, x, y, w, h, target, elapsed) {
  let renderer = target || window;
  let currentMillis = elapsed === undefined ? millis() : elapsed;
  let canvasRatio = w / h;
  let imageRatio = img.width / img.height;
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;

  if (imageRatio > canvasRatio) {
    sw = img.height * canvasRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / canvasRatio;
    let maxScroll = img.height - sh;
    let scrollProgress = min(currentMillis / (chartDuration * 1000), 1);
    sy = maxScroll * (1 - scrollProgress);
  }

  renderer.image(img, x, y, w, h, sx, sy, sw, sh);
}

function windowResized() {
  resizeCanvas(windowHeight, windowHeight);
  noSmooth();
  positionNameInput();
}
