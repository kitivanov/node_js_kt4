const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();

function genId(length = 6) {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let id = "";
    for (let i = 0; i < length; i++) {
        id += chars[Math.floor(Math.random() * chars.length)];
    }
    return id;
}

const db = new sqlite3.Database("urls.db");

db.run(`
    CREATE TABLE IF NOT EXISTS urls (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        original TEXT,
        short TEXT
    )
`);

app.get("/create", (req, res) => {
    const original = req.query.url;
    if (!original) return res.send("Ошибка: укажите ?url=");

    const short = genId(6);

    db.run(
        `INSERT INTO urls (original, short) VALUES (?, ?)`,
        [original, short],
        function (err) {
            if (err) return res.send("Ошибка БД");

            const shortUrl = `http://localhost:3000/${short}`;
            res.send(`Сокращённый URL: <a href="${shortUrl}">${shortUrl}</a>`);
        }
    );
});

app.get("/:short", (req, res) => {
    const short = req.params.short;

    db.get(
        `SELECT original FROM urls WHERE short = ?`,
        [short],
        (err, row) => {
            if (!row) return res.status(404).send("Ссылка не найдена");

            res.redirect(row.original);
        }
    );
});

app.listen(3000, () => {
    console.log("Сервер запущен: http://localhost:3000");
});
