// Киргизский номер
const kgInput = document.querySelector('#kg_phone_input');
const kgButton = document.querySelector('#kg_phone_button');
const kgResult = document.querySelector('#kg_phone_result');

// Российский номер
const ruInput = document.querySelector('#ru_phone_input');
const ruButton = document.querySelector('#ru_phone_button');
const ruResult = document.querySelector('#ru_phone_result');

// Регулярные выражения
const kgRegExp = /^\+996 [2579]\d{2} \d{2}-\d{2}-\d{2}$/;
const ruRegExp = /^\+7 \d{3} \d{3}-\d{2}-\d{2}$/;

// Проверка для Кыргызстана
kgButton.addEventListener('click', () => {
  if (kgRegExp.test(kgInput.value)) {
    kgResult.textContent = '✅ Этот киргизский номер существует';
    kgResult.style.color = 'green';
  } else {
    kgResult.textContent = ' Неверный формат номера';
    kgResult.style.color = 'red';
  }
});

// Проверка для России
ruButton.addEventListener('click', () => {
  if (ruRegExp.test(ruInput.value)) {
    ruResult.textContent = '✅ Этот российский номер существует';
    ruResult.style.color = 'green';
  } else {
    ruResult.textContent = ' Неверный формат номера';
    ruResult.style.color = 'red';
  }
});

