(() => {
  'use strict';

  const sky            = document.getElementById('sky');
  const ui             = document.getElementById('ui');
  const timerDisplay   = document.getElementById('timer');

  const door           = document.getElementById('doorPoint');
  const backInside     = document.getElementById('backInsidePoint');
  const keypadPoint    = document.getElementById('keypadPoint');
  const groundPostit   = document.getElementById('groundPostitPlane');
  const wallpaperPoint = document.getElementById('wallpaperPoint');

  const popupPostit    = document.getElementById('postit');
  const wallpaperUI    = document.getElementById('wallpaper');
  const keypadUI       = document.getElementById('keypad');
  const codeInput      = document.getElementById('codeInput');
  const codeError      = document.getElementById('codeError');

  const endingScreen   = document.getElementById('endingScreen');
  const failScreen     = document.getElementById('failScreen');

  let timeLeft = 120;
  let timerId  = null;
  let gameOver = false;

  const show     = el => (el.style.display = 'block');
  const hide     = el => (el.style.display = 'none');
  const showFlex = el => (el.style.display = 'flex');
  const setVisible = (entity, visible) => entity.setAttribute('visible', visible);

  function formatTime(t) {
    const m = Math.floor(t / 60);
    const s = String(t % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function startTimer() {
    if (timerId) return;
    timerId = setInterval(() => {
      if (gameOver) return;
      timeLeft--;
      timerDisplay.textContent = formatTime(timeLeft);
      if (timeLeft <= 0) lose();
    }, 1000);
  }

  function stopTimer() {
    if (timerId) clearInterval(timerId);
    timerId = null;
  }

  function lose() {
    stopTimer();
    gameOver = true;
    timerDisplay.textContent = '0:00';
    showFlex(failScreen);
    ui.style.opacity = '0';
    hide(keypadUI);
    hide(wallpaperUI);
  }

  function win() {
    stopTimer();
    gameOver = true;
    hide(keypadUI);
    showFlex(endingScreen);
    ui.style.opacity = '0';
    timerDisplay.style.opacity = '0';
  }

  document.getElementById('startBtn').addEventListener('click', () => {
    hide(document.getElementById('introScreen'));
    startTimer();
  });

  wallpaperPoint.addEventListener('click', () => {
    if (gameOver) return;
    show(wallpaperUI);
  });

  document.getElementById('closeWallpaper').addEventListener('click', () => {
    hide(wallpaperUI);
  });

  door.addEventListener('click', () => {
    if (gameOver) return;
    sky.setAttribute('src', './outside.jpg');
    setVisible(door, false);
    setVisible(wallpaperPoint, false);
    setVisible(groundPostit, true);
    setVisible(backInside, true);
    ui.textContent = 'You are outside. Find the post-it with the code!';
  });

  groundPostit.addEventListener('click', () => {
    if (gameOver) return;
    show(popupPostit);
    ui.textContent = '7382? Go back inside and check the whiteboard...';
  });

  popupPostit.addEventListener('click', () => {
    hide(popupPostit);
  });

  backInside.addEventListener('click', () => {
    if (gameOver) return;
    sky.setAttribute('src', './401.jpg');
    setVisible(backInside, false);
    setVisible(groundPostit, false);
    setVisible(keypadPoint, true);
    setVisible(wallpaperPoint, true);
    ui.textContent = 'Click the TV to enter the word.';
  });

  keypadPoint.addEventListener('click', () => {
    if (gameOver) return;
    show(keypadUI);
    codeInput.focus();
  });

  function submitCode() {
    if (gameOver) return;
    if (codeInput.value.trim().toUpperCase() === 'TVGO') {
      win();
    } else {
      show(codeError);
      codeInput.value = '';
      codeInput.focus();
    }
  }

  document.getElementById('submitCode').addEventListener('click', submitCode);
  codeInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') submitCode();
  });

  document.getElementById('closeKeypad').addEventListener('click', () => {
    hide(keypadUI);
    codeInput.value = '';
    hide(codeError);
  });

  document.querySelectorAll('.restart').forEach(btn => {
    btn.addEventListener('click', () => location.reload());
  });
})();