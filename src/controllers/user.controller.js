const User = require('../models/User');

// Créer un utilisateur
exports.create = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Récupérer tous les utilisateurs
exports.getAll = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users.map(user => ({
      _id: user._id,
      nom: user.nom,
      prenom: user.prenom,
      ville: user.ville, 
      phone: user.phone,
      type: user.type,
      token: user.token,
    })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Récupérer un utilisateur par ID
exports.getById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Récupérer un utilisateur par téléphone
exports.getByPhone = async (req, res) => {
  try {
    const user = await User.findOne({ phone: req.params.phone });
    if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Mettre à jour un utilisateur
exports.update = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé' });
    res.json({message:"Utilisateur modifié avec succès",user:user});
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateByPhone = async (req, res) => {
  try {
    const user = await User.findOneAndUpdate({ phone: req.params.phone }, req.body, { new: true });
    if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé' });
    res.json({message:"Utilisateur modifié avec succès",user:user});
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Supprimer un utilisateur
exports.remove = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé' });
    res.json({message: "Utilisateur supprimé avec succès"});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
