// ------------------------- IMPORTS -------------------------
const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json()); // pour parser le JSON dans les requêtes

const users = []; // tableau initial vide
let nextUserId = 0; // ID auto-incrémenté

// ------------------------- ROUTES -------------------------

// Route test simple
app.get('/hello', (req, res) => {
    res.send("Hello ISGB");
});

// Route racine
app.get('/', (req, res) => {
    res.send("Merci Nodemon !");
});

// Lister tous les utilisateurs
app.get('/users', (req, res) => {
    if (users.length === 0) {
        return res.status(404).json({ message: "Aucun utilisateur trouvé" });
    }
    res.status(200).json(users);
});

// Ajouter un utilisateur
app.post('/users/add', (req, res) => {
    const newUser = {
        id: nextUserId++, // ID unique auto-incrémenté
        ...req.body
    };
    users.push(newUser);
    res.status(201).json({
        message: "Utilisateur ajouté avec succès",
        user: newUser
    });
});

// Supprimer un utilisateur
app.delete('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    const deletedUser = users.splice(index, 1)[0];
    res.status(200).json({
        message: "Utilisateur supprimé avec succès",
        user: deletedUser
    });
});

// ------------------------- SERVEUR -------------------------
app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});
