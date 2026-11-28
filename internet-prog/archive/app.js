const items = [
  { title: 'Гимнокалициум', value: 180 },
  { title: 'Ребуция', value: 90 }
];

function countItems() {
  return items.length;
}

console.log('Количество записей:', countItems());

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

const button = document.getElementById('count-btn');

button.addEventListener('click', function() {
  document.getElementById('count').textContent = countItems();
});