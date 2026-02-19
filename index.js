const express = require("express");

const app = express();
const PORT = 3000;

// Middleware pour lire le JSON
app.use(express.json());

// API POST
app.post("/api/users", (req, res) => {
  const { nom, email } = req.body;

  // Validation
  if (!nom || !email) {
    return res.status(400).json({
      message: "Nom et adresse e-mail requis",
    });
  }

  // Simulation de sauvegarde
  const utilisateur = {
    id: Date.now(),
    nom,
    email,
  };

  res.status(201).json({
    message: "Utilisateur créé avec succès",
    donnees: utilisateur,
  });
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`Serveur en cours d'exécution sur le port ${PORT}`);
});