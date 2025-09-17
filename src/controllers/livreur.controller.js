const Livreur = require('../models/Livreur');

exports.create = async (req, res) => {
  try {
    const livreur = await Livreur.create(req.body);
    res.status(201).json(livreur);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const livreurs = await Livreur.find().populate('user', 'nom prenom phone ville');
    res.json(livreurs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const livreur = await Livreur.findById(req.params.id).populate('user');
    if (!livreur) return res.status(404).json({ message: 'Livreur non trouvé' });
    res.json(livreur);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByUserId = async (req, res) => {
  try {
    const livreur = await Livreur.findOne({ user: req.params.id }).populate('user');
    if (!livreur) return res.status(404).json({ message: 'Livreur non trouvé' });
    res.json(livreur);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const livreur = await Livreur.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!livreur) return res.status(404).json({ message: 'Livreur non trouvé' });
    res.json({message:"Livreur modifié avec succès",livreur:livreur, ok:true});
  } catch (err) {
    res.status(400).json({ error: err.message, ok:false });
  }
};

exports.updateByUserId = async (req, res) => {
  try {
    const livreur = await Livreur.findOneAndUpdate({ user: req.params.id }, req.body, { new: true });
    if (!livreur) return res.status(404).json({ message: 'Livreur non trouvé' });
    res.json({message:"Livreur modifié avec succès", ok:true});
  } catch (err) {
    res.status(400).json({ error: err.message, ok:false });
  }
}

exports.getByStatus = async (req, res) => {
  try {
    const livreurs = await Livreur.find({ status: req.params.status }).populate('user', 'nom prenom phone ville');
    res.json({livreurs:livreurs.map(livreurs => ({
      _id: livreurs._id,
      user: livreurs.user,
      address: livreurs.address,
      status: livreurs.status,
    })), ok:true});
  } catch (err) {
    res.status(500).json({ error: err.message, ok:false });
  }
};

exports.remove = async (req, res) => {
  try {
    const livreur = await Livreur.findByIdAndDelete(req.params.id);
    if (!livreur) return res.status(404).json({ message: 'Livreur non trouvé' });
    res.json({message:"Livreur supprimé avec succès", ok:true });
  } catch (err) {
    res.status(500).json({ error: err.message, ok:false });
  }
};

