const express = require("express");
const app = express();

// Middleware de journalisation
const loggerMiddleware = (req, res, next) => {
    const now = new Date();                 
    const time = now.toLocaleTimeString(); // heure
    const date = now.toLocaleDateString(); // date

    console.log(`[${date} ${time}] ${req.method} ${req.path}`);

    next(); 
};

// utilisation du middleware (sur toutes les routes)
app.use(loggerMiddleware);

// une route simple
app.get("/", (req, res) => {
    res.send("ex1");
});

// deuxième route
app.get("/test", (req, res) => {
    res.send("une deuxieme API");
});

// démarrage du serveur
app.listen(3000, () => {
    console.log("Serveur lancé sur http://localhost:3000");
});
