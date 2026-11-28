УЧЕБНЫЙ НАБОР: КОРОТКИЕ ЛАБОРАТОРНЫЕ

Откройте условия в Praktikum_Internet_programmirovanie.docx.
Папка public предназначена для клиентских файлов. start.html лежит в корне.
Код в templates — заготовки с TODO, а не законченные решения.

ЛР 1 и 2: создайте отдельную папку проекта. Скопируйте start.html как
index.html и public/images как images. Node.js пока не требуется.

ЛР 3: добавьте в index.html список <ul id="catalog">...</ul>,
кнопку <button id="count-btn" type="button">Посчитать</button>,
абзац <p id="count"></p> и <script src="app.js" defer></script> в head.
Скопируйте templates/step3.js как app.js и заполните TODO.

Перед ЛР 4: установите Node.js LTS с https://nodejs.org/.
Если node не найден, перезапустите редактор и терминал.
Перенесите свою страницу, style.css, app.js и images в public этого набора.
Запустите из корня набора: node practice_api.mjs
Откройте http://localhost:3000/; остановка — Ctrl+C.
Готовый сервер не требует npm install.
Замените кнопку count-btn на load-btn с надписью "Загрузить каталог".
Добавьте <p id="status"></p>, сохраните catalog и count.
Скопируйте templates/step4.js как public/app.js и заполните TODO.
GET /api/items?variant=courses — три записи.
Темы: courses (курсы), books (книги), events (мероприятия), games (игры),
products (товары), places (места для посещения).
Для своего варианта выберите соответствующий код.

ЛР 5: остановите practice_api.mjs. В корне набора выполните:
npm install
npm start
Сначала /api/info отвечает 501: это подсказка о незаполненном TODO.
Измените отмеченный блок в server.cjs, перезапустите сервер и проверьте
http://localhost:3000/api/info. /api/items уже реализован.
Маршрут собственного сервера не использует параметр variant:
набор выбирается переменной topic в server.cjs.

ЛР 6: добавьте info-btn и info, затем допишите в public/app.js
код из templates/step6.js и заполните TODO. Для собственного сервера
измените путь загрузки каталога на /api/items без параметров.
Откройте http://localhost:3000/ и проверьте обе кнопки.

При занятом порте остановите предыдущий сервер через Ctrl+C.
При ответе "Файл не найден" добавьте свой index.html в public.
HTTP-задания выполняйте через localhost; file:// для них не подходит.
Если npm install не удаётся из-за сети, сообщите преподавателю:
установка и первая проверка могут быть выполнены на лабораторном занятии.
Преподаватель может предварительно подготовить среду для своей демонстрации.

Демонстрация первых лекций: node practice_api.mjs,
затем http://localhost:3000/demo.html. Форма показывает параметры без записи.
В обязательных лабораторных нет POST, базы данных и публикации сайта.
