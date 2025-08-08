const images = [
  'crosswalk', 'bus', 'car', 'traffic light', 'stairs',
  'bicycle', 'mountain', 'palm tree', 'fire hydrant'
];

const memeInsults = [
  "You're so slow, the CAPTCHA gave up.",
  "Even my grandma clicks faster.",
  "Snail mode activated.",
  "This isn’t Minesweeper, click already!",
  "Did you fall asleep?",
  "Captchas fear you... because you never finish them.",
  "I've seen sloths with more urgency.",
  "Speed limit: you.",
  "This is why robots are winning.",
  "Insert coin to continue your brain."
];

let correctLabel = '';
const grid = document.getElementById('captcha-grid');
const instruction = document.getElementById('instruction');
const errorMsg = document.getElementById('error-msg');
const memeInsult = document.getElementById('meme-insult');
const verifyBtn = document.getElementById('verify-btn');

function getRandomLabel(exclude = '') {
  let newLabel;
  do {
    newLabel = images[Math.floor(Math.random() * images.length)];
  } while (newLabel === exclude);
  return newLabel;
}

function getRandomInsult() {
  return memeInsults[Math.floor(Math.random() * memeInsults.length)];
}

function generateGrid(label) {
  grid.innerHTML = '';
  for (let i = 0; i < 9; i++) {
    const item = document.createElement('div');
    item.classList.add('captcha-item');
    item.dataset.label = Math.random() < 0.4 ? label : getRandomLabel(label);
    item.textContent = item.dataset.label;
    item.addEventListener('click', () => {
      item.classList.toggle('selected');
    });
    grid.appendChild(item);
  }
}

function randomizeCaptcha() {
  correctLabel = getRandomLabel();
  instruction.innerHTML = `Select all images with <strong>${correctLabel}s</strong>`;
  generateGrid(correctLabel);
  memeInsult.textContent = getRandomInsult();
}

verifyBtn.addEventListener('click', () => {
  errorMsg.textContent = 'Oops! CAPTCHA updated. Try again.';
  randomizeCaptcha();
});

// Super fast updates: every 1.5–2.5 seconds
setInterval(() => {
  randomizeCaptcha();
  errorMsg.textContent = 'CAPTCHA updated due to inactivity!';
}, Math.floor(Math.random() * 1000) + 1500);

// Initial load
randomizeCaptcha();
