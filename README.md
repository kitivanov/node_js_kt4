# node_js_kt4
Сервис сокращения URL КТ4

## Установка и запуск:
npm init -y

npm install express mongoose nanoid

node server.js

сервер будет доступен по адресу: http://localhost:3000

При первом запуске создастся файл БД sqlite

## Использование
Создание короткого URL

Запрос HTTP (в браузере) например:

http://localhost:3000/create?url=https://google.com


Вернется подобный ответ:

Сокращённый URL: http://localhost:3000/ab32fQ

По ссылке откроется адрес, указанный в ендпоинте, в параметре url "create"
