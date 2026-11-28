
const { generateExcel } = require("./excel");

generateExcel()
    .then((result) => {
        console.log("Excel generado correctamente");
        console.log("Mes del reporte:", new Date().toISOString().slice(0, 7));
        console.log("Total de ingresos: S/", result.totalSales);
        console.log("Total de gastos: S/", result.totalExpenses);
        console.log("Ganancia neta: S/", result.profit);
        console.log("Cantidad de ventas:", result.cantidadVentas);
        console.log("Cantidad de gastos:", result.cantidadGastos);
        console.log("Archivo:", result.filePath);
    })
    .catch((error) => {
        console.log("Error al generar Excel:", error.message);
    });
