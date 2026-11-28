
const readline = require("readline");
const { createAdmin } = require("./auth");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Escribe tu usuario administrador: ", (username) => {
    rl.question("Escribe tu contraseña: ", async (password) => {
        try {
            await createAdmin(username.trim(), password);
        } catch (error) {
            console.log("Error: " + error.message);
        }

        rl.close();
    });
});
