const mysql = require('mysql2');
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '250904',
    database: 'quan_ly_thu_vien_merged'
});

module.exports = db;
