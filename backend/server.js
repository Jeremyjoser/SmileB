
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const session = require("express-session");
const SQLiteStore = require("connect-sqlite3")(session);
const path = require("path");
const fs = require("fs");

const db = require("./database");
const { loginAdmin } = require("./auth");
const salesRouter = require("./sales");
const ordersRouter = require("./orders");

const app = express();
const PORT = process.env.PORT || 3000;

const frontendPath = path.join(__dirname, "..");
const databasePath = process.env.DB_PATH ||
    path.join(__dirname, "../database/smile.db");

const sessionDirectory = process.env.SESSION_DB_DIR ||
    path.dirname(databasePath);

fs.mkdirSync(sessionDirectory, { recursive: true });

app.set("trust proxy", 1);

const allowedOrigins = [
    "http://localhost:5500",
    "http://127.0.0.1:5500",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: true,
    credentials: true
}));

app.use(express.json());

app.use(session({
    store: new SQLiteStore({
        db: "sessions.sqlite",
        dir: sessionDirectory
    }),
    name: "smile.sid",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 1000 * 60 * 60 * 8
    }
}));

// Publicar únicamente los archivos del frontend
app.get(["/", "/index.html"], (req, res) => {
    res.sendFile(path.join(frontendPath, "index.html"));
});

app.use("/css", express.static(path.join(frontendPath, "css")));
app.use("/js", express.static(path.join(frontendPath, "js")));
app.use("/img", express.static(path.join(frontendPath, "img")));
app.use("/images", express.static(path.join(frontendPath, "images")));

// Rutas de pedidos, ventas y gastos
app.use("/api", salesRouter);
app.use("/api", ordersRouter);

app.get("/api", (req, res) => {
    res.json({
        mensaje: "Servidor SMILE funcionando correctamente"
    });
});

// Inicio de sesión
app.post("/api/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                mensaje: "Completa todos los campos"
            });
        }

        const valid = await loginAdmin(username, password);

        if (!valid) {
            return res.status(401).json({
                mensaje: "Usuario o contraseña incorrectos"
            });
        }

        req.session.user = username;

        res.json({
            mensaje: "Inicio de sesión exitoso",
            usuario: username
        });
    } catch (error) {
        console.error("Error en login:", error);

        res.status(500).json({
            mensaje: "Error al iniciar sesión"
        });
    }
});

// Comprobar sesión
app.get("/api/session", (req, res) => {
    if (!req.session.user) {
        return res.status(401).json({
            autenticado: false
        });
    }

    res.json({
        autenticado: true,
        usuario: req.session.user
    });
});

// Cerrar sesión
app.post("/api/logout", (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).json({
                mensaje: "No se pudo cerrar la sesión"
            });
        }

        res.clearCookie("smile.sid");

        res.json({
            mensaje: "Sesión cerrada correctamente"
        });
    });
});

app.listen(PORT, () => {
    console.log(`Servidor SMILE iniciado en el puerto ${PORT}`);
});
