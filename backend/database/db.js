const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Подключаемся к существующей БД
const db = new sqlite3.Database(
    path.join(__dirname, '../attestation_book.sqlite'),
    sqlite3.OPEN_READWRITE,
    (err) => {
        if (err) {
            console.error('❌ Ошибка подключения к БД:', err.message);
        } else {
            console.log('✅ Подключено к БД: attestation_book.sqlite');
            // Включаем внешние ключи
            db.run('PRAGMA foreign_keys = ON');
        }
    }
);

// Обёртки для промисов
db.runAsync = function(sql, params = []) {
    return new Promise((resolve, reject) => {
        this.run(sql, params, function(err) {
            if (err) reject(err);
            else resolve({ id: this.lastID, changes: this.changes });
        });
    });
};

db.getAsync = function(sql, params = []) {
    return new Promise((resolve, reject) => {
        this.get(sql, params, (err, row) => {
            if (err) reject(err);
            else resolve(row);
        });
    });
};

db.allAsync = function(sql, params = []) {
    return new Promise((resolve, reject) => {
        this.all(sql, params, (err, rows) => {
            if (err) reject(err);
            else resolve(rows);
        });
    });
};

module.exports = db;