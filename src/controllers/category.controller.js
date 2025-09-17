const Category = require('../models/Category');

const CategoryType = {
  _id: String,
  name: String,
  description: String,
  image: String,
}

exports.create = async (req, res) => {
  try {
    const category = await Category.create(req.body);
    res.status(201).json(category);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories.map(category => {
      return {
        _id: category._id,
        categoryName: category.categoryName,
        categoryDescription: category.categoryDescription,
        categoryImage: category.categoryImage,
      }
    }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: 'Catégorie non trouvée' });
    res.json({
      _id: category._id,
      categoryName: category.categoryName,
      categoryDescription: category.categoryDescription,
      categoryImage: category.categoryImage,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!category) return res.status(404).json({ message: 'Catégorie non trouvée' });
    res.json({
      _id: category._id,
      categoryName: category.categoryName,
      categoryDescription: category.categoryDescription,
      categoryImage: category.categoryImage,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) return res.status(404).json({ message: 'Catégorie non trouvée' });
    res.json({ message: 'Catégorie supprimée avec succès', category: { 
      _id: category._id,
      categoryName: category.categoryName,
      categoryDescription: category.categoryDescription,
      categoryImage: category.categoryImage,
    }});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
