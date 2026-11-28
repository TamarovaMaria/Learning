// ЛР 3. Скопируйте этот файл в свой app.js.
// Названия и числа можно изменить под тему своего каталога.
const items = [
  { title: 'Основы веба', value: 16 },
  { title: 'Цифровая иллюстрация', value: 24 },
  { title: 'Создание игры', value: 12 }
];

function countItems() {
  // TODO 1: верните количество элементов массива items.
  return 0;
}

console.log('Количество записей:', countItems());

// Эта функция уже готова. Разберите её вместе с преподавателем.
function showItems(data) {
  const list = document.getElementById('catalog');
  list.replaceChildren();
  for (const item of data) {
    const li = document.createElement('li');
    li.textContent = `${item.title} — ${item.value}`;
    list.append(li);
  }
}
showItems(items);

// TODO 2 после лекции 5: найдите count-btn, назначьте обработчик click,
// выведите результат countItems() в элемент count через textContent.
