// ЛР 5. Готовый сервер: измените только блок TODO.
const express = require('express');
const path = require('node:path');
const app = express();
const port = Number(process.env.WEB_COURSE_PORT || 3000);
// При необходимости выберите books, events, games, products или places.
const topic = 'courses';
const items = require(`./data/${topic}.json`);

app.use(express.static(path.join(__dirname, 'public')));
app.get('/api/items', (req, res) => {
  res.json(items);
});
app.get('/api/info', (req, res) => {
  // TODO: замените следующую строку ответом res.json с полями
  // author (ваше имя/учебный идентификатор), topic, count (items.length).
  res.json({
    author: 'Тамарова Мария ЦИСЭбв-31',
    topic: topic,
    count: items.length
  });
});
app.use((req, res) => res.status(404).json({ error: 'Маршрут не найден' }));
const server = app.listen(port, '127.0.0.1', () => {
  console.log(`Страница: http://localhost:${port}/`);
  console.log(`Информация: http://localhost:${port}/api/info`);
});
server.on('error', error => {
  console.error(error.code === 'EADDRINUSE' ? 'Порт занят: остановите другой сервер через Ctrl+C.' : error.message);
  process.exitCode = 1;
});
