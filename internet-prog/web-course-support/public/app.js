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
    const response = await fetch('/api/items');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    // TODO 2: вместо console.log вызовите готовую showItems(data).
    showItems(data);
    status.textContent = 'Данные загружены';
  } catch (error) {
    status.textContent = 'Не удалось загрузить данные';
    console.error(error.message);
  } finally {
    button.disabled = false;
  }
}

// ЛР 6: допишите в конец своего app.js из ЛР 4.
async function loadInfo() {
  const output = document.getElementById('info');
  output.textContent = 'Загрузка...';
  try {
    const response = await fetch('/api/info');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    // TODO: замените console.log строкой с output.textContent.
    // Покажите имя автора data.author и количество записей data.count.
    output.textContent = `${data.author} — записей: ${data.count}`;
  } catch (error) {
    output.textContent = 'Не удалось получить информацию';
    console.error(error.message);
  }
}
document.getElementById('info-btn').addEventListener('click', loadInfo);

