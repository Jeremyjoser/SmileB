
const bcrypt = require("bcrypt");
const db = require("./database");

async function createAdmin(username, password) {
    if (!username || !password || password.length < 8) {
        throw new Error("Usuario y contraseña de mínimo 8 caracteres son obligatorios");
    }

    const existingAdmin = db.prepare(
        "SELECT id FROM users WHERE username = ?"
    ).get(username);

    if (existingAdmin) {
        throw new Error("Ese usuario ya existe");
    }

    const passwordHash = await bcrypt.hash(password, 12);

    db.prepare(`
        INSERT INTO users (username, password_hash)
        VALUES (?, ?)
    `).run(username, passwordHash);

    console.log("Administrador creado correctamente");
}

async function loginAdmin(username, password) {
    const user = db.prepare(
        "SELECT * FROM users WHERE username = ?"
    ).get(username);

    if (!user) {
        return false;
    }

    return bcrypt.compare(password, user.password_hash);
}

module.exports = {
    createAdmin,
    loginAdmin
};
