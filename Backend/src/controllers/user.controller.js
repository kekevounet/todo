const prisma = require('../config/db');

// Ajouter un nom et prénom
exports.createUser = async (req, res) => {
  try {
    const { nom, prenom } = req.body;

    if (!nom || !prenom) {
      return res.status(400).json({ error: 'Le nom et le prénom sont requis.' });
    }

    const newUser = await prisma.user.create({
      data: { nom, prenom },
    });

    res.status(201).json(newUser);
  } catch (error) {
  console.error("Erreur Prisma détaillée :", error);
  res.status(500).json({ error: error.message || "Erreur lors de l’enregistrement." });
}

};

// Récupérer la liste (pour vérifier)
exports.getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la récupération.' });
  }
};