
const express = require("express");
const db = require("./database");

const router = express.Router();

router.post("/orders", (req, res) => {
    try {
        const {
            customerName,
            phone,
            address,
            note,
            items,
            total
        } = req.body;

        if (
            typeof customerName !== "string" ||
            !customerName.trim() ||
            typeof phone !== "string" ||
            !phone.trim() ||
            typeof address !== "string" ||
            !address.trim() ||
            !Array.isArray(items) ||
            items.length === 0 ||
            !Number.isFinite(total) ||
            total <= 0
        ) {
            return res.status(400).json({
                mensaje: "Completa correctamente los datos del pedido"
            });
        }

        const result = db.prepare(`
            INSERT INTO orders (
                customer_name,
                phone,
                address,
                note,
                items_json,
                total,
                status
            )
            VALUES (?, ?, ?, ?, ?, ?, 'pending')
        `).run(
            customerName.trim(),
            phone.trim(),
            address.trim(),
            typeof note === "string" ? note.trim() : "",
            JSON.stringify(items),
            total
        );

        res.status(201).json({
            mensaje: "Pedido registrado correctamente",
            orderId: result.lastInsertRowid
        });

    } catch (error) {
        console.error("Error al registrar pedido:", error);

        res.status(500).json({
            mensaje: "No se pudo registrar el pedido"
        });
    }
});

module.exports = router;
