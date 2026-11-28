import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Готовый инструмент для демонстрации HTTP и лабораторной 4.
// Запись данных в нём намеренно не реализована: маршрут с информацией о проекте добавляется в ЛР 5.
const root = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(root, 'public');
const port = Number(process.env.WEB_COURSE_PORT || 3000);
const variants = ['courses', 'books', 'events', 'games', 'products', 'places'];
const fixtures = {};
for (const variant of variants) {
  fixtures[variant] = JSON.parse(await readFile(path.join(root, 'data', `${variant}.json`), 'utf8'));
}
const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon' };

function json(res, status, body, isHead = false) {
  res.writeHead(status, {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store'});
  res.end(isHead ? undefined : JSON.stringify(body));
}

const server = http.createServer(async (req, res) => {
  const isHead = req.method === 'HEAD';
  try {
    const url = new URL(req.url, `http://localhost:${port}`);
    if (req.method !== 'GET' && !isHead) {
      res.setHeader('Allow', 'GET, HEAD');
      return json(res, 405, {error: 'Готовый сервер поддерживает только чтение. В этом практикуме используется только чтение.'});
    }
    if (url.pathname === '/echo') {
      return json(res, 200, {received: Object.fromEntries(url.searchParams), saved: false}, isHead);
    }
    if (url.pathname === '/api/items') {
      const variant = url.searchParams.get('variant') || 'courses';
      if (!variants.includes(variant)) return json(res, 400, {error: 'Неизвестный вариант'}, isHead);
      const delay = Number(url.searchParams.get('delay') || 0);
      if (Number.isFinite(delay) && delay > 0) await new Promise(r => setTimeout(r, Math.min(delay, 2000)));
      if (url.searchParams.get('fail') === '1') return json(res, 500, {error: 'Учебная ошибка сервера'}, isHead);
      return json(res, 200, url.searchParams.get('empty') === '1' ? [] : fixtures[variant], isHead);
    }
    if (url.pathname.startsWith('/api/')) return json(res, 404, {error: 'Маршрут не найден'}, isHead);
    const pathname = decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname);
    const file = path.resolve(publicDir, `.${pathname}`);
    if (!file.startsWith(publicDir + path.sep)) return json(res, 403, {error: 'Доступ запрещён'}, isHead);
    let bytes;
    try { bytes = await readFile(file); }
    catch {
      return json(res, 404, {error: 'Файл не найден. Добавьте свои клиентские файлы в public.'}, isHead);
    }
    res.writeHead(200, {'Content-Type': `${mime[path.extname(file)] || 'application/octet-stream'}${['.html','.css','.js','.json','.svg'].includes(path.extname(file)) ? '; charset=utf-8' : ''}`, 'Cache-Control': 'no-store'});
    res.end(isHead ? undefined : bytes);
  } catch {
    json(res, 400, {error: 'Некорректный запрос'}, isHead);
  }
});
server.on('error', error => {
  if (error.code === 'EADDRINUSE') console.error(`Порт ${port} занят. Остановите другой сервер через Ctrl+C.`);
  else console.error(error.message);
  process.exitCode = 1;
});
server.listen(port, '127.0.0.1', () => {
  console.log(`Демо: http://localhost:${port}/demo.html`);
  console.log(`Работа студента: http://localhost:${port}/ (сначала добавьте public/index.html)`);
  console.log('Остановка: Ctrl+C');
});
