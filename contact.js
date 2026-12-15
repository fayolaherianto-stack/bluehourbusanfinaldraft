// 1. Interactive Package & Price Calculator
const tourChoices = document.querySelectorAll('.tour-choice');
const minusBtn = document.getElementById('minusGuest');
const plusBtn = document.getElementById('plusGuest');
const guestCountEl = document.getElementById('guestCount');
const totalDisplay = document.getElementById('totalPriceDisplay');
const packageSelect = document.getElementById('packageInterest');

let selectedType = 'group';
let unitPrice = 79999;
let guests = 1;

function updateCalculator() {
  const maxGuests = selectedType === 'private' ? 7 : 8;
  if (guests > maxGuests) guests = maxGuests;
  guestCountEl.textContent = guests;

  const total = selectedType === 'group' ? unitPrice * guests : unitPrice;
  const label = selectedType === 'group' ? `${guests} guest(s)` : `Private group up to 7`;
  totalDisplay.innerHTML = `Total Price: &#8361;${total.toLocaleString()} (${label})`;
}

tourChoices.forEach((card) => {
  card.addEventListener('click', () => {
    tourChoices.forEach((c) => c.classList.remove('selected'));
    card.classList.add('selected');
    selectedType = card.dataset.type;
    unitPrice = Number(card.dataset.price);
    packageSelect.selectedIndex = selectedType === 'group' ? 0 : 1;
    updateCalculator();
  });
});

minusBtn.addEventListener('click', () => {
  if (guests > 1) {
    guests--;
    updateCalculator();
  }
});

plusBtn.addEventListener('click', () => {
  const max = selectedType === 'private' ? 7 : 8;
  if (guests < max) {
    guests++;
    updateCalculator();
  }
});

// 2. Contact Form Validation (Block 7.4)
const contactForm = document.getElementById('contactForm');
const formResult = document.getElementById('formResult');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    formResult.textContent = 'Please fill in all required fields (*).';
    formResult.className = 'error';
  } else if (!email.includes('@')) {
    formResult.textContent = 'Please enter a valid email address.';
    formResult.className = 'error';
  } else {
    formResult.textContent = `Thank you, ${name}! Your Blue Hour Busan inquiry has been received. We will reply shortly.`;
    formResult.className = 'success';
    contactForm.reset();
  }
});