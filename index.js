const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '12345',
    database: 'mahasiswa'
});

db.connect((err) => {
    if (err) {
        console.error('Koneksi gagal:', err);
        return;
    }
    console.log('Database connected!');
});

app.get('/', (req, res) => {
    res.send('Server API aktif');
});

app.get('/mahasiswa', (req, res) => {
    db.query('SELECT * FROM mahasiswa', (err, results) => {
        if (err) {
            res.status(500).json(err);
            return;
        }
        res.json(results);
    });
});

app.post('/mahasiswa', (req, res) => {
    const { nama, umur } = req.body;

    if (!nama || !umur) {
        return res.json({ message: "Data tidak lengkap" });
    }

    const sql = 'INSERT INTO mahasiswa (nama, umur) VALUES (?, ?)';
    db.query(sql, [nama, umur], (err, result) => {
        if (err) {
            res.status(500).json(err);
            return;
        }
        res.json({
            message: 'Data berhasil ditambahkan',
            id: result.insertId
        });
    });
});

app.listen(3000, () => {
    console.log('Server jalan di http://localhost:3000');
});