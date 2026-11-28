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
    console.log(data);
    output.textContent = 'Допишите вывод информации';
  } catch (error) {
    output.textContent = 'Не удалось получить информацию';
    console.error(error.message);
  }
}
document.getElementById('info-btn').addEventListener('click', loadInfo);
