
const express = require("express");
const db = require("./database");

const router = express.Router();

function verificarSesion(req, res, next) {
    if (!req.session.user) {
        return res.status(401).json({
            mensaje: "Debes iniciar sesión como administrador"
        });
    }

    next();
}

function validarRegistro(req, res, next) {
    const { description, amount } = req.body;

    if (
        typeof description !== "string" ||
        !description.trim() ||
        !Number.isFinite(amount) ||
        amount <= 0
    ) {
        return res.status(400).json({
            mensaje: "Ingresa una descripción y un importe válido"
        });
    }

    req.body.description = description.trim();
    next();
}

router.post("/sales", verificarSesion, validarRegistro, (req, res) => {
    try {
        const { description, amount } = req.body;

        const result = db.prepare(`
            INSERT INTO sales (description, amount, status)
            VALUES (?, ?, 'paid')
        `).run(description, amount);

        res.json({
            mensaje: "Venta registrada correctamente",
            id: result.lastInsertRowid
        });
    } catch (error) {
        res.status(500).json({
            mensaje: "No se pudo registrar la venta"
        });
    }
});

router.post("/expenses", verificarSesion, validarRegistro, (req, res) => {
    try {
        const { description, amount } = req.body;

        const result = db.prepare(`
            INSERT INTO expenses (description, amount)
            VALUES (?, ?)
        `).run(description, amount);

        res.json({
            mensaje: "Gasto registrado correctamente",
            id: result.lastInsertRowid
        });
    } catch (error) {
        res.status(500).json({
            mensaje: "No se pudo registrar el gasto"
        });
    }
});

router.get("/summary", verificarSesion, (req, res) => {
    try {
        const month = req.query.month;

        if (!month || !/^\d{4}-\d{2}$/.test(month)) {
            return res.status(400).json({
                mensaje: "Indica el mes con el formato AAAA-MM"
            });
        }

        const sales = db.prepare(`
            SELECT COALESCE(SUM(amount), 0) AS total
            FROM sales
            WHERE status = 'paid'
            AND strftime('%Y-%m', created_at) = ?
        `).get(month);

        const expenses = db.prepare(`
            SELECT COALESCE(SUM(amount), 0) AS total
            FROM expenses
            WHERE strftime('%Y-%m', created_at) = ?
        `).get(month);

        res.json({
            mes: month,
            ingresos: sales.total,
            gastos: expenses.total,
            ganancia: sales.total - expenses.total
        });
    } catch (error) {
        res.status(500).json({
            mensaje: "No se pudo calcular el resumen"
        });
    }
});

module.exports = router;
