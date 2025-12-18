const express = require('express');
const app = express();

// Lire le JSON dans le body
app.use(express.json());

// Middleware pour valider username et password
const validateUserFields = (req, res, next) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).send('Erreur : les champs "username" et "password" sont obligatoires.');
    }

    next(); // continuer vers la route suivante
};

// Route d'exemple
app.post('/login', validateUserFields, (req, res) => {
    res.send('Connexion réussie !');
});

// Démarrage serveur
app.listen(3000, () => {
    console.log("Serveur lancé sur http://localhost:3000");
});
