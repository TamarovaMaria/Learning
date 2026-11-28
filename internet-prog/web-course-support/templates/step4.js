// ЛР 4. Замените содержимое своего app.js этим шаблоном.
function showItems(data) {
  const list = document.getElementById('catalog');
  list.replaceChildren();
  for (const item of data) {
    const li = document.createElement('li');
    li.textContent = `${item.title} — ${item.value}`;
    list.append(li);
  }
  document.getElementById('count').textContent = `Записей: ${data.length}`;
}

async function loadItems() {
  const status = document.getElementById('status');
  const button = document.getElementById('load-btn');
  button.disabled = true;
  status.textContent = 'Загрузка...';
  try {
    // TODO 1: замените путь на /api/items?variant=courses.
    // Можно использовать books, products или другой код темы из README.
    const response = await fetch('/api/missing');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    // TODO 2: вместо console.log вызовите готовую showItems(data).
    console.log(data);
    status.textContent = 'Данные загружены';
  } catch (error) {
    status.textContent = 'Не удалось загрузить данные';
    console.error(error.message);
  } finally {
    button.disabled = false;
  }
}
document.getElementById('load-btn').addEventListener('click', loadItems);
