const express = require('express');
const router = express.Router();
const db = require('../db');
const { body, param, validationResult } = require('express-validator');

router.get('/buku', (req, res) => {
    db.query("SELECT * FROM buku", (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json(result);
    });
});

router.get('/buku/:id',
    param('id').isInt().withMessage("ID harus angka"),
    (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json(errors);

        db.query("SELECT * FROM buku WHERE id = ?", [req.params.id], (err, result) => {
            if (err) return res.status(500).json({ error: err });
            res.json(result);
        });
});

router.post('/buku',
    body('judul').notEmpty().withMessage("Judul wajib diisi"),
    body('penulis').notEmpty().withMessage("Penulis wajib diisi"),
    body('tahun').isInt().withMessage("Tahun harus angka"),
    (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json(errors);

        const { judul, penulis, tahun } = req.body;
        db.query(
            "INSERT INTO buku (judul, penulis, tahun) VALUES (?, ?, ?)",
            [judul, penulis, tahun],
            (err, result) => {
                if (err) return res.status(500).json({ error: err });
                res.json({ message: "Buku berhasil ditambahkan", id: result.insertId });
            }
        );
});

router.put('/buku/:id',
    param('id').isInt(),
    body('judul').notEmpty(),
    body('penulis').notEmpty(),
    body('tahun').isInt(),
    (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json(errors);

        const { judul, penulis, tahun } = req.body;

        db.query(
            "UPDATE buku SET judul=?, penulis=?, tahun=? WHERE id=?",
            [judul, penulis, tahun, req.params.id],
            (err) => {
                if (err) return res.status(500).json({ error: err });
                res.json({ message: "Data buku berhasil diperbarui" });
            }
        );
});

router.delete('/buku/:id',
    param('id').isInt(),
    (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json(errors);

        db.query("DELETE FROM buku WHERE id = ?", [req.params.id], (err) => {
            if (err) return res.status(500).json({ error: err });
            res.json({ message: "Buku berhasil dihapus" });
        });
});

module.exports = router;