const db = require("../config/database");

// =========================
// GET ALL MENU
// =========================
const getAllMenu = (req, res) => {

    const sql = `
        SELECT
            menu.id,
            kategori.nama_kategori,
            menu.nama_menu,
            menu.slug,
            menu.deskripsi,
            menu.harga,
            menu.gambar,
            menu.stok
        FROM menu
        JOIN kategori
        ON kategori.id = menu.kategori_id
        ORDER BY menu.id DESC
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

};

// =========================
// GET MENU BY ID
// =========================
const getMenuById = (req, res) => {

    const sql = `
        SELECT * FROM menu
        WHERE id=?
    `;

    db.query(sql, [req.params.id], (err, result) => {

        if (err) return res.status(500).json(err);

        res.json(result[0]);

    });

};

// =========================
// CREATE MENU
// =========================
const createMenu = (req, res) => {

    const {
        kategori_id,
        nama_menu,
        slug,
        deskripsi,
        harga,
        gambar,
        stok
    } = req.body;

    const sql = `
        INSERT INTO menu
        (
            kategori_id,
            nama_menu,
            slug,
            deskripsi,
            harga,
            gambar,
            stok
        )
        VALUES (?,?,?,?,?,?,?)
    `;

    db.query(sql, [

        kategori_id,
        nama_menu,
        slug,
        deskripsi,
        harga,
        gambar,
        stok

    ], (err, result) => {

        if (err)
            return res.status(500).json(err);

        res.json({

            message: "Menu berhasil ditambahkan"

        });

    });

};

// =========================

// =========================
// UPDATE MENU
// =========================

const updateMenu = (req, res) => {

    const { id } = req.params;

    const {
        kategori_id,
        nama_menu,
        slug,
        deskripsi,
        harga,
        gambar,
        stok
    } = req.body;

    const sql = `
        UPDATE menu
        SET
            kategori_id=?,
            nama_menu=?,
            slug=?,
            deskripsi=?,
            harga=?,
            gambar=?,
            stok=?
        WHERE id=?
    `;

    db.query(
        sql,
        [
            kategori_id,
            nama_menu,
            slug,
            deskripsi,
            harga,
            gambar,
            stok,
            id
        ],
        (err) => {

            if (err)
                return res.status(500).json(err);

            res.json({
                message: "Menu berhasil diupdate"
            });

        }
    );

};

// =========================
// DELETE MENU
// =========================

const deleteMenu = (req, res) => {

    const { id } = req.params;

    const sql = `
        DELETE FROM menu
        WHERE id=?
    `;

    db.query(sql, [id], (err) => {

        if (err)
            return res.status(500).json(err);

        res.json({
            message: "Menu berhasil dihapus"
        });

    });

};

module.exports = {

    getAllMenu,
    getMenuById,
    createMenu,
    updateMenu,
    deleteMenu

};