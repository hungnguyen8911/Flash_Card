const levels = [
  {
    title: 'Từ quen thuộc',
    eyebrow: 'LEVEL 01 · NỀN TẢNG',
    cards: [
      { word: 'meeting', pronunciation: '/ˈmiː.tɪŋ/', part: 'danh từ', meaning: 'cuộc họp', example: 'We have a meeting at ten.', translation: 'Chúng ta có một cuộc họp lúc 10 giờ.', tip: 'Meeting thường đi cùng have hoặc attend.' },
      { word: 'schedule', pronunciation: '/ˈskedʒ.uːl/', part: 'danh từ / động từ', meaning: 'lịch trình; lên lịch', example: 'Please check the meeting schedule.', translation: 'Vui lòng kiểm tra lịch họp.', tip: 'Schedule là “lịch” cho các hoạt động đã được sắp xếp.' },
      { word: 'office', pronunciation: '/ˈɑː.fɪs/', part: 'danh từ', meaning: 'văn phòng', example: 'Her office is on the third floor.', translation: 'Văn phòng của cô ấy ở tầng ba.', tip: 'Office là nơi làm việc; officer là nhân viên/chức vụ.' },
      { word: 'customer', pronunciation: '/ˈkʌs.tə.mɚ/', part: 'danh từ', meaning: 'khách hàng', example: 'The customer needs more information.', translation: 'Khách hàng cần thêm thông tin.', tip: 'Customer là người mua hoặc sử dụng dịch vụ.' },
      { word: 'employee', pronunciation: '/ɪmˈplɔɪ.iː/', part: 'danh từ', meaning: 'nhân viên', example: 'All employees must wear an ID badge.', translation: 'Tất cả nhân viên phải đeo thẻ.', tip: 'Employee là người được thuê làm việc; employer là người thuê.' }
    ]
  },
  {
    title: 'Giao tiếp văn phòng',
    eyebrow: 'LEVEL 02 · CÔNG VIỆC',
    cards: [
      { word: 'deadline', pronunciation: '/ˈded.laɪn/', part: 'danh từ', meaning: 'hạn chót', example: 'The deadline for the report is Friday.', translation: 'Hạn chót nộp báo cáo là thứ Sáu.', tip: 'Deadline là mốc cuối cần hoàn thành công việc.' },
      { word: 'attend', pronunciation: '/əˈtend/', part: 'động từ', meaning: 'tham dự', example: 'Will you attend the training session?', translation: 'Bạn sẽ tham dự buổi đào tạo chứ?', tip: 'Attend a meeting = tham dự một cuộc họp.' },
      { word: 'arrange', pronunciation: '/əˈreɪndʒ/', part: 'động từ', meaning: 'sắp xếp, thu xếp', example: 'I will arrange a room for the interview.', translation: 'Tôi sẽ sắp xếp phòng cho buổi phỏng vấn.', tip: 'Arrange thường dùng khi thu xếp lịch, chỗ hoặc cuộc hẹn.' },
      { word: 'confirm', pronunciation: '/kənˈfɝːm/', part: 'động từ', meaning: 'xác nhận', example: 'Please confirm your reservation by email.', translation: 'Vui lòng xác nhận đặt chỗ qua email.', tip: 'Confirm = làm cho thông tin chắc chắn, chính thức.' },
      { word: 'available', pronunciation: '/əˈveɪ.lə.bəl/', part: 'tính từ', meaning: 'có sẵn; rảnh', example: 'Are you available for a call this afternoon?', translation: 'Chiều nay bạn có rảnh để gọi điện không?', tip: 'Available có thể nói về thời gian rảnh hoặc hàng hóa có sẵn.' }
    ]
  },
  {
    title: 'Từ hay gặp trong TOEIC',
    eyebrow: 'LEVEL 03 · THỬ THÁCH',
    cards: [
      { word: 'invoice', pronunciation: '/ˈɪn.vɔɪs/', part: 'danh từ', meaning: 'hóa đơn', example: 'The invoice will be sent after delivery.', translation: 'Hóa đơn sẽ được gửi sau khi giao hàng.', tip: 'Invoice thường xuất hiện trong ngữ cảnh thanh toán công việc.' },
      { word: 'shipment', pronunciation: '/ˈʃɪp.mənt/', part: 'danh từ', meaning: 'lô hàng; việc vận chuyển', example: 'The shipment is expected to arrive tomorrow.', translation: 'Lô hàng dự kiến sẽ đến vào ngày mai.', tip: 'Shipment liên quan đến ship (vận chuyển bằng đường biển/gửi hàng).' },
      { word: 'postpone', pronunciation: '/poʊstˈpoʊn/', part: 'động từ', meaning: 'hoãn lại', example: 'The company postponed the product launch.', translation: 'Công ty đã hoãn buổi ra mắt sản phẩm.', tip: 'Postpone something until a later time = hoãn việc gì sang lúc khác.' },
      { word: 'inquiry', pronunciation: '/ɪnˈkwaɪə.ri/', part: 'danh từ', meaning: 'câu hỏi; yêu cầu tìm hiểu', example: 'Thank you for your inquiry about our services.', translation: 'Cảm ơn bạn đã hỏi về các dịch vụ của chúng tôi.', tip: 'Inquiry thường dùng trong email hỏi thông tin.' },
      { word: 'maintenance', pronunciation: '/ˈmeɪn.tən.əns/', part: 'danh từ', meaning: 'sự bảo trì, bảo dưỡng', example: 'The elevator is closed for maintenance.', translation: 'Thang máy tạm đóng để bảo trì.', tip: 'Maintenance giúp thiết bị tiếp tục hoạt động tốt.' }
    ]
  }
];

const STORAGE_KEY = 'toeic-cards-remembered-v1';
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
const rememberButton = document.querySelector('#remember-button');
const rememberLabel = document.querySelector('#remember-label');
const progressLabel = document.querySelector('#progress-label');
const progressFill = document.querySelector('#progress-fill');
const progressTrack = document.querySelector('.progress-track');
const progressMessage = document.querySelector('#progress-message');

let activeLevel = 0;
let activeCard = 0;
let isFlipped = false;
let remembered = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'));

function cardKey(levelIndex, cardIndex) {
  return `${levelIndex}-${cardIndex}`;
}

function updateProgress() {
  const totalCards = levels.reduce((total, level) => total + level.cards.length, 0);
  const count = remembered.size;
  const percentage = (count / totalCards) * 100;
  progressLabel.textContent = `${count} / ${totalCards}`;
  progressFill.style.width = `${percentage}%`;
  progressTrack.setAttribute('aria-valuenow', String(count));
  progressMessage.textContent = count === 0
    ? 'Bắt đầu học từ đầu tiên nhé!'
    : count === totalCards
      ? 'Tuyệt vời! Bạn đã nhớ hết 15 từ.'
      : `Bạn đã ghi nhớ ${count} từ. Cố lên nhé!`;

  levelButtons.forEach((button, index) => {
    const level = levels[index];
    const complete = level.cards.every((_, cardIndex) => remembered.has(cardKey(index, cardIndex)));
    button.classList.toggle('is-complete', complete);
  });
}

function renderCard() {
  const level = levels[activeLevel];
  const card = level.cards[activeCard];
  const key = cardKey(activeLevel, activeCard);

  levelEyebrow.textContent = level.eyebrow;
  levelTitle.textContent = level.title;
  cardCounter.innerHTML = `${String(activeCard + 1).padStart(2, '0')} <span>/ ${String(level.cards.length).padStart(2, '0')}</span>`;
  cardProgressFill.style.width = `${((activeCard + 1) / level.cards.length) * 100}%`;
  cardCategory.textContent = isFlipped ? 'NGHĨA & VÍ DỤ' : 'TỪ VỰNG';
  cardContent.innerHTML = isFlipped
    ? `<span class="definition">${card.meaning}</span>
       <span class="example">${card.example}<span class="example-translation">${card.translation}</span></span>
       <span class="memory-tip">✦ Mẹo nhớ: ${card.tip}</span>`
    : `<span class="word">${card.word}</span>
       <span class="pronunciation">${card.pronunciation}</span>
       <span class="part-of-speech">${card.part}</span>`;

  flashcard.setAttribute('aria-label', isFlipped
    ? `Mặt sau: ${card.meaning}. Chạm để xem từ vựng`
    : `Từ ${card.word}. Chạm để xem nghĩa`);
  rememberButton.classList.toggle('is-remembered', remembered.has(key));
  rememberLabel.textContent = remembered.has(key) ? 'Đã ghi nhớ' : 'Mình đã nhớ';
  previousButton.disabled = activeCard === 0;
  nextButton.disabled = activeCard === level.cards.length - 1;
}

function setCard(index) {
  const lastCard = levels[activeLevel].cards.length - 1;
  activeCard = Math.max(0, Math.min(index, lastCard));
  isFlipped = false;
  renderCard();
}

function flipCard() {
  isFlipped = !isFlipped;
  renderCard();
}

function saveRemembered() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...remembered]));
}

flashcard.addEventListener('click', flipCard);
previousButton.addEventListener('click', () => setCard(activeCard - 1));
nextButton.addEventListener('click', () => setCard(activeCard + 1));

rememberButton.addEventListener('click', () => {
  const key = cardKey(activeLevel, activeCard);
  if (remembered.has(key)) remembered.delete(key);
  else remembered.add(key);
  saveRemembered();
  updateProgress();
  renderCard();
});

levelButtons.forEach((button) => {
  button.addEventListener('click', () => {
    activeLevel = Number(button.dataset.level) - 1;
    setCard(0);
    levelButtons.forEach((levelButton, index) => {
      const isActive = index === activeLevel;
      levelButton.classList.toggle('is-active', isActive);
      levelButton.setAttribute('aria-pressed', String(isActive));
    });
  });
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
