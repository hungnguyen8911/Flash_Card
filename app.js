const allCards = window.toeicVocabulary.map((card, index) => ({ ...card, id: index }));
const levels = Array.from({ length: 3 }, (_, index) => {
  const start = Math.floor((allCards.length * index) / 3);
  const end = Math.floor((allCards.length * (index + 1)) / 3);
  const cards = allCards.slice(start, end);
  return {
    title: `Nhóm từ ${index + 1}`,
    eyebrow: `LEVEL 0${index + 1} · ${cards.length} TỪ`,
    cards
  };
});

const STORAGE_KEY = 'toeic-cards-remembered-v3';
const levelButtons = [...document.querySelectorAll('.level-button')];
const flashcard = document.querySelector('#flashcard');
const cardContent = document.querySelector('#card-content');
const cardCategory = document.querySelector('#card-category');
const cardCounter = document.querySelector('#card-counter');
const cardProgressFill = document.querySelector('#card-progress-fill');
const levelEyebrow = document.querySelector('#level-eyebrow');
const levelTitle = document.querySelector('#level-title');
const previousButton = document.querySelector('#previous-button');
const nextButton = document.querySelector('#next-button');
const shuffleButton = document.querySelector('#shuffle-button');
const rememberButton = document.querySelector('#remember-button');
const rememberLabel = document.querySelector('#remember-label');
const progressLabel = document.querySelector('#progress-label');
const progressFill = document.querySelector('#progress-fill');
const progressTrack = document.querySelector('.progress-track');
const progressMessage = document.querySelector('#progress-message');
const totalCardCount = document.querySelector('#total-card-count');
const dailyBadge = document.querySelector('.daily-badge');
const levelSubtitles = levelButtons.map((button) => button.querySelector('.level-text small'));

let activeLevel = 'all';
let activeCard = 0;
let isFlipped = false;
let remembered = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'));
let activeCards = shuffleCards(allCards);

function cardKey(card) {
  return String(card.id);
}

function shuffleCards(cards) {
  const shuffled = [...cards];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

function updateProgress() {
  const totalCards = levels.reduce((total, level) => total + level.cards.length, 0);
  const count = remembered.size;
  const percentage = (count / totalCards) * 100;
  progressLabel.textContent = `${count} / ${totalCards}`;
  progressFill.style.width = `${percentage}%`;
  progressTrack.setAttribute('aria-valuemax', String(totalCards));
  progressTrack.setAttribute('aria-valuenow', String(count));
  progressMessage.textContent = count === 0
    ? 'Bắt đầu học từ đầu tiên nhé!'
    : count === totalCards
      ? `Tuyệt vời! Bạn đã nhớ hết ${totalCards} từ.`
      : `Bạn đã ghi nhớ ${count} từ. Cố lên nhé!`;

  levelButtons.forEach((button, index) => {
    const selectedCards = button.dataset.level === 'all'
      ? allCards
      : levels[Number(button.dataset.level) - 1].cards;
    const complete = selectedCards.every((card) => remembered.has(cardKey(card)));
    button.classList.toggle('is-complete', complete);
  });
}

function renderCard() {
  const card = activeCards[activeCard];
  const key = cardKey(card);
  const level = activeLevel === 'all'
    ? { title: 'Tất cả từ vựng', eyebrow: `TẤT CẢ · ${activeCards.length} TỪ` }
    : levels[Number(activeLevel) - 1];

  levelEyebrow.textContent = level.eyebrow;
  levelTitle.textContent = level.title;
  cardCounter.innerHTML = `${String(activeCard + 1).padStart(2, '0')} <span>/ ${String(activeCards.length).padStart(2, '0')}</span>`;
  cardProgressFill.style.width = `${((activeCard + 1) / activeCards.length) * 100}%`;
  cardCategory.textContent = isFlipped ? 'NGHĨA & NGỮ CẢNH' : card.source.toUpperCase();
  cardContent.innerHTML = isFlipped
    ? `<span class="definition">${escapeHtml(card.meaning)}</span>
       ${card.detail ? `<span class="example">${card.source === 'Part 1' ? 'Ngữ cảnh TOEIC' : 'Họ từ'}: ${escapeHtml(card.detail)}</span>` : ''}`
    : `<span class="word">${escapeHtml(card.word)}</span>
       <span class="pronunciation">${card.synonyms ? `Từ đồng nghĩa: ${escapeHtml(card.synonyms)}` : 'Chưa có từ đồng nghĩa trong file'}</span>
       <span class="part-of-speech">${escapeHtml(card.source)}</span>`;

  flashcard.setAttribute('aria-label', isFlipped
    ? `Mặt sau: ${card.meaning}. Chạm để xem từ vựng`
    : `Từ ${card.word}. Chạm để xem nghĩa`);
  rememberButton.classList.toggle('is-remembered', remembered.has(key));
  rememberLabel.textContent = remembered.has(key) ? 'Đã ghi nhớ' : 'Mình đã nhớ';
  previousButton.disabled = activeCard === 0;
  nextButton.disabled = activeCard === activeCards.length - 1;
}

function setCard(index) {
  const lastCard = activeCards.length - 1;
  activeCard = Math.max(0, Math.min(index, lastCard));
  isFlipped = false;
  renderCard();
}

function selectDeck(level) {
  activeLevel = level;
  const cards = level === 'all' ? allCards : levels[Number(level) - 1].cards;
  activeCards = shuffleCards(cards);
  setCard(0);
  levelButtons.forEach((button) => {
    const isActive = button.dataset.level === activeLevel;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
}

function reshuffleDeck() {
  activeCards = shuffleCards(activeCards);
  setCard(0);
}

function flipCard() {
  isFlipped = !isFlipped;
  renderCard();
}

function saveRemembered() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...remembered]));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

flashcard.addEventListener('click', flipCard);
previousButton.addEventListener('click', () => setCard(activeCard - 1));
nextButton.addEventListener('click', () => setCard(activeCard + 1));
shuffleButton.addEventListener('click', reshuffleDeck);

rememberButton.addEventListener('click', () => {
  const key = cardKey(activeCards[activeCard]);
  if (remembered.has(key)) remembered.delete(key);
  else remembered.add(key);
  saveRemembered();
  updateProgress();
  renderCard();
});

levelButtons.forEach((button) => {
  button.addEventListener('click', () => {
    selectDeck(button.dataset.level);
  });
});

const totalCards = levels.reduce((total, level) => total + level.cards.length, 0);
totalCardCount.textContent = `${totalCards} từ vựng`;
dailyBadge.setAttribute('aria-label', `${totalCards} từ vựng trong 3 cấp độ`);
levelSubtitles.forEach((subtitle, index) => {
  const level = levelButtons[index].dataset.level;
  const count = level === 'all' ? allCards.length : levels[Number(level) - 1].cards.length;
  subtitle.textContent = `${count} từ vựng${level === 'all' ? ' · xáo trộn' : ''}`;
});

document.addEventListener('keydown', (event) => {
  if (event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
  if (event.code === 'Space') {
    if (event.target instanceof HTMLButtonElement) return;
    event.preventDefault();
    flipCard();
  } else if (event.key === 'ArrowLeft') {
    setCard(activeCard - 1);
  } else if (event.key === 'ArrowRight') {
    setCard(activeCard + 1);
  }
});

updateProgress();
renderCard();
