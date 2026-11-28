
const ExcelJS = require("exceljs");
const path = require("path");
const db = require("./database");

async function generateExcel(month = new Date().toISOString().slice(0, 7)) {
    if (!/^\d{4}-\d{2}$/.test(month)) {
        throw new Error("El mes debe tener el formato AAAA-MM");
    }

    const workbook = new ExcelJS.Workbook();

    const summarySheet = workbook.addWorksheet("Resumen mensual");
    const salesSheet = workbook.addWorksheet("Ventas");
    const expensesSheet = workbook.addWorksheet("Gastos");

    const sales = db.prepare(`
        SELECT id, description, amount, status, created_at
        FROM sales
        WHERE strftime('%Y-%m', created_at) = ?
        ORDER BY created_at DESC
    `).all(month);

    const expenses = db.prepare(`
        SELECT id, description, amount, created_at
        FROM expenses
        WHERE strftime('%Y-%m', created_at) = ?
        ORDER BY created_at DESC
    `).all(month);

    const totalSales = sales
        .filter(sale => sale.status === "paid")
        .reduce((sum, sale) => sum + sale.amount, 0);

    const totalExpenses = expenses
        .reduce((sum, expense) => sum + expense.amount, 0);

    const profit = totalSales - totalExpenses;

    summarySheet.addRows([
        ["REPORTE MENSUAL SMILE"],
        ["Mes", month],
        [],
        ["Concepto", "Importe"],
        ["Ingresos", totalSales],
        ["Gastos", totalExpenses],
        ["Ganancia neta", profit],
        [],
        ["Cantidad de ventas", sales.length],
        ["Cantidad de gastos", expenses.length]
    ]);

    summarySheet.getRow(1).font = { bold: true, size: 16 };
    summarySheet.getRow(4).font = { bold: true };
    summarySheet.getColumn(1).width = 25;
    summarySheet.getColumn(2).width = 20;

    for (let row = 5; row <= 7; row++) {
        summarySheet.getCell(row, 2).numFmt = '"S/ " #,##0.00';
    }

    salesSheet.columns = [
        { header: "ID", key: "id", width: 10 },
        { header: "Descripción", key: "description", width: 30 },
        { header: "Importe (S/)", key: "amount", width: 18 },
        { header: "Estado", key: "status", width: 15 },
        { header: "Fecha", key: "created_at", width: 25 }
    ];

    salesSheet.addRows(sales);
    salesSheet.getRow(1).font = { bold: true };

    expensesSheet.columns = [
        { header: "ID", key: "id", width: 10 },
        { header: "Descripción", key: "description", width: 30 },
        { header: "Importe (S/)", key: "amount", width: 18 },
        { header: "Fecha", key: "created_at", width: 25 }
    ];

    expensesSheet.addRows(expenses);
    expensesSheet.getRow(1).font = { bold: true };

    salesSheet.getColumn("amount").numFmt = '"S/ " #,##0.00';
    expensesSheet.getColumn("amount").numFmt = '"S/ " #,##0.00';

    const filePath = path.join(__dirname, "../reports/ventas.xlsx");

    await workbook.xlsx.writeFile(filePath);

    return {
        filePath,
        totalSales,
        totalExpenses,
        profit,
        cantidadVentas: sales.length,
        cantidadGastos: expenses.length
    };
}

module.exports = { generateExcel };
