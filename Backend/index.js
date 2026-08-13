require('dotenv').config();
const express = require('express');
const cors = require('cors');

// Import de la route utilisateur
const userRoutes = require('./src/routes/user.routes');

const app = express();
const PORT = process.env.PORT || 5000;

// 1. Middlewares
app.use(cors()); // Autorise le frontend React à communiquer avec l'API
app.use(express.json()); // Permet de lire les données JSON envoyées dans le req.body

// 2. Route de test basique
app.get('/', (req, res) => {
  res.send('API Backend opérationnelle !');
});

// 3. Liaison de la route d'API
app.use('/api/users', userRoutes);

// 4. Gestion des routes inexistantes (404)
app.use((req, res) => {
  res.status(404).json({ error: 'Route non trouvée' });
});

// 5. Démarrage du serveur
app.listen(PORT, () => {
  console.log(`Serveur prêt et à l'écoute sur http://localhost:${PORT}`);
});